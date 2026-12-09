import { createInterface } from 'node:readline/promises';
import { Writable } from 'node:stream';

import { hash } from '../lib/auth/password.js';
import { LoginField } from '../lib/validation/auth/login-field.js';
import { loginFormSchema } from '../lib/validation/auth/login-form-schema.js';
import {
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
} from '../lib/validation/auth/password-policy.js';
import {
  createCliClient,
  readConnectionString,
  readHostname,
  requireLocalDatabase,
} from '../prisma/cli-client.js';
import { AdminRole } from '../prisma/generated/enums.ts';

const Action = {
  CREATE: '1',
  SET_PASSWORD: '2',
};

const ActionLabel = {
  [Action.CREATE]: 'create an administrator',
  [Action.SET_PASSWORD]: 'set a new password',
};

const RoleChoice = {
  SUPERADMIN: '1',
  MARKETING: '2',
};

const ROLE_BY_CHOICE = {
  [RoleChoice.SUPERADMIN]: AdminRole.SUPERADMIN,
  [RoleChoice.MARKETING]: AdminRole.MARKETING,
};

const RoleLabel = {
  [AdminRole.SUPERADMIN]: 'superadmin',
  [AdminRole.MARKETING]: 'marketing',
};

const Answer = {
  YES: 'yes',
  NO: 'no',
};

const DUPLICATE_KEY = 'P2002';

const silentOutput = new Writable({
  write: (chunk, encoding, callback) => callback(),
});

const refuse = reason => new Error(`${reason} Nothing was changed.`);

const withPrompt = async (output, read) => {
  const prompt = createInterface({
    input: process.stdin,
    output,
    terminal: true,
    historySize: 0,
  });
  const controller = new AbortController();
  const question = query =>
    prompt.question(query, { signal: controller.signal });

  prompt.on('SIGINT', () => prompt.close());
  prompt.on('close', () => controller.abort());

  try {
    return await read(question);
  } catch (error) {
    if (controller.signal.aborted) {
      process.stdout.write('\n');

      throw refuse('Cancelled.');
    }

    throw error;
  } finally {
    prompt.close();
  }
};

const askHidden = async (question, query) => {
  process.stdout.write(query);

  const answer = await question('');

  process.stdout.write('\n');

  return answer;
};

const requireTerminal = () => {
  if (!process.stdin.isTTY) {
    throw refuse(
      'Run this command in an interactive terminal, for example the VS Code terminal.'
    );
  }
};

const requireAction = answer => {
  const action = answer.trim();

  if (!Object.values(Action).includes(action)) {
    throw refuse('Unknown action.');
  }

  return action;
};

const requireRole = answer => {
  const choice = answer.trim();

  if (!Object.hasOwn(ROLE_BY_CHOICE, choice)) {
    throw refuse('Unknown role.');
  }

  return ROLE_BY_CHOICE[choice];
};

const requireEmail = answer => {
  const parsed = loginFormSchema.shape[LoginField.EMAIL].safeParse(answer);

  if (!parsed.success) {
    throw refuse('This is not an email address.');
  }

  return parsed.data;
};

const requirePassword = ({ password, repeated }) => {
  if (password !== repeated) {
    throw refuse('The two passwords differ.');
  }

  if (
    password.length < MIN_PASSWORD_LENGTH ||
    password.length > MAX_PASSWORD_LENGTH
  ) {
    throw refuse(
      `The password must be ${MIN_PASSWORD_LENGTH} to ${MAX_PASSWORD_LENGTH} characters long.`
    );
  }

  return password;
};

const readRequest = async question => {
  const action = requireAction(
    await question(
      `Action — ${Action.CREATE}: ${ActionLabel[Action.CREATE]}, ${Action.SET_PASSWORD}: ${ActionLabel[Action.SET_PASSWORD]}: `
    )
  );
  const role =
    action === Action.CREATE
      ? requireRole(
          await question(
            `Role — ${RoleChoice.SUPERADMIN}: superadmin, ${RoleChoice.MARKETING}: marketing: `
          )
        )
      : null;
  const email = requireEmail(await question('Email: '));

  return { action, role, email };
};

const readPassword = async question =>
  requirePassword({
    password: await askHidden(
      question,
      'Password (nothing is shown while you type): '
    ),
    repeated: await askHidden(question, 'Repeat the password: '),
  });

const findAccountId = async (db, { action, email }) => {
  const account = await db.adminUser.findUnique({
    where: { email },
    select: { id: true },
  });

  if (action === Action.CREATE && account) {
    throw refuse(`An administrator with ${email} already exists.`);
  }

  if (action === Action.SET_PASSWORD && !account) {
    throw refuse(`No administrator has ${email}.`);
  }

  return account?.id ?? null;
};

const findAccountAndReadPassword = (db, request) =>
  withPrompt(silentOutput, async question => {
    const accountId = await findAccountId(db, request);

    return {
      account: { ...request, accountId },
      password: await readPassword(question),
    };
  });

const askYesOrNo = async question => {
  const answer = (
    await question(`Type ${Answer.YES} to continue or ${Answer.NO} to cancel: `)
  ).trim();

  return Object.values(Answer).includes(answer) ? answer : askYesOrNo(question);
};

const describeRequest = (hostname, { action, email, role }) => {
  const roleLine = role ? `Role: ${RoleLabel[role]}\n` : '';

  return `Database: ${hostname}\nAction: ${ActionLabel[action]}\nEmail: ${email}\n${roleLine}`;
};

const confirm = (hostname, account) =>
  withPrompt(process.stdout, async question => {
    process.stdout.write(describeRequest(hostname, account));

    if ((await askYesOrNo(question)) === Answer.NO) {
      throw refuse('Not confirmed.');
    }
  });

const createAdmin = async (db, { email, role }, password) => {
  try {
    await db.adminUser.create({
      data: { email, role, passwordHash: await hash(password) },
    });
  } catch (error) {
    if (error.code === DUPLICATE_KEY) {
      throw refuse(`An administrator with ${email} already exists.`);
    }

    throw error;
  }

  return `Created the administrator ${email} (${RoleLabel[role]}).`;
};

const setPassword = async (db, { email, accountId }, password) => {
  const passwordHash = await hash(password);
  const [, { count }] = await db.$transaction([
    db.adminUser.update({
      where: { id: accountId },
      data: { passwordHash },
    }),
    db.session.deleteMany({ where: { userId: accountId } }),
  ]);

  return `Set a new password for ${email}. Sessions ended: ${count}.`;
};

const run = async (db, hostname) => {
  const request = await withPrompt(process.stdout, readRequest);
  const { account, password } = await findAccountAndReadPassword(db, request);

  await confirm(hostname, account);

  return account.action === Action.CREATE
    ? createAdmin(db, account, password)
    : setPassword(db, account, password);
};

async function main() {
  const connectionString = readConnectionString();

  requireLocalDatabase(connectionString, 'change an administrator account on');
  requireTerminal();

  const db = createCliClient(connectionString);

  try {
    process.stdout.write(`${await run(db, readHostname(connectionString))}\n`);
  } finally {
    await db.$disconnect();
  }
}

try {
  await main();
} catch (error) {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
}
