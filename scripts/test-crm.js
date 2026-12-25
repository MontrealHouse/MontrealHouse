import { createServer } from 'node:http';
import { setTimeout as wait } from 'node:timers/promises';

const HOST = '127.0.0.1';
const PORT = 4010;
const ENDPOINT_PATH = '/api/actions';
const EXPECTED_ACTION = 'partner-custom-form';
const FORM_CONTENT_TYPE = 'application/x-www-form-urlencoded';
const JSON_CONTENT_TYPE = 'application/json';
const ACTION_FIELD = 'action';
const REQUIRED_FIELDS = ['token', 'partner_id'];
const MASKED_FIELDS = new Set(['token']);
const DELAY_MS = 20_000;
const MODE_VARIABLE = 'TEST_CRM_MODE';
const ALLOWED_METHOD = 'POST';

const Mode = {
  SUCCESS: 'success',
  REJECT: 'reject',
  ERROR: 'error',
  DELAY: 'delay',
};

const Status = {
  OK: 200,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  SERVICE_UNAVAILABLE: 503,
};

const MODES = new Set(Object.values(Mode));
const ACCEPTED = { success: true };
const REFUSED = { success: false };

let requestCount = 0;

const toClock = () =>
  new Date().toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    fractionalSecondDigits: 3,
    hourCycle: 'h23',
  });

const createExchange = response => {
  requestCount += 1;
  const number = requestCount;
  const log = message => console.log(`[#${number} ${toClock()}] ${message}`);

  const reply = (status, body) => {
    const text = JSON.stringify(body);

    response.writeHead(status, { 'Content-Type': JSON_CONTENT_TYPE });
    response.end(text);
    log(`answered ${status} ${text}`);
  };

  return { log, reply };
};

const readMode = () => process.env[MODE_VARIABLE]?.trim() || Mode.SUCCESS;

const readBody = async request => {
  const chunks = [];

  for await (const chunk of request) {
    chunks.push(chunk);
  }

  return Buffer.concat(chunks).toString('utf8');
};

const isFormRequest = request =>
  (request.headers['content-type'] ?? '').startsWith(FORM_CONTENT_TYPE);

const toPrintedValue = (name, value) =>
  MASKED_FIELDS.has(name) ? `<set, ${value.length} characters>` : value;

const printParameters = (exchange, parameters) => {
  for (const [name, value] of parameters) {
    exchange.log(`  ${name} = ${toPrintedValue(name, value)}`);
  }
};

const findProblems = parameters => {
  const missing = REQUIRED_FIELDS.filter(name => !parameters.get(name));
  const problems = missing.map(name => `${name} is missing`);

  if (parameters.get(ACTION_FIELD) !== EXPECTED_ACTION) {
    problems.push(`action is not ${EXPECTED_ACTION}`);
  }

  return problems;
};

const replyByMode = async (exchange, mode) => {
  if (mode === Mode.REJECT) {
    exchange.reply(Status.OK, REFUSED);
    return;
  }

  if (mode === Mode.ERROR) {
    exchange.reply(Status.SERVICE_UNAVAILABLE, REFUSED);
    return;
  }

  if (mode === Mode.DELAY) {
    exchange.log(`waiting ${DELAY_MS} ms before answering`);
    await wait(DELAY_MS);
  }

  exchange.reply(Status.OK, ACCEPTED);
};

const handleRequest = async (request, response, mode) => {
  const exchange = createExchange(response);
  const { pathname } = new URL(request.url, `http://${HOST}`);

  exchange.log(`received ${request.method} ${pathname}`);

  if (pathname !== ENDPOINT_PATH) {
    exchange.reply(Status.NOT_FOUND, REFUSED);
    return;
  }

  if (request.method !== ALLOWED_METHOD) {
    response.setHeader('Allow', ALLOWED_METHOD);
    exchange.reply(Status.METHOD_NOT_ALLOWED, REFUSED);
    return;
  }

  if (!isFormRequest(request)) {
    exchange.log(`refused: the body is not ${FORM_CONTENT_TYPE}`);
    exchange.reply(Status.BAD_REQUEST, REFUSED);
    return;
  }

  const parameters = new URLSearchParams(await readBody(request));

  printParameters(exchange, parameters);

  const problems = findProblems(parameters);

  if (problems.length > 0) {
    exchange.log(`refused: ${problems.join('; ')}`);
    exchange.reply(Status.OK, REFUSED);
    return;
  }

  exchange.log('request accepted');
  await replyByMode(exchange, mode);
};

const start = () => {
  const mode = readMode();

  if (!MODES.has(mode)) {
    console.error(
      `Unknown ${MODE_VARIABLE} "${mode}". Use one of: ${[...MODES].join(', ')}.`
    );
    process.exitCode = 1;
    return;
  }

  const server = createServer((request, response) => {
    handleRequest(request, response, mode).catch(err => {
      console.error(`request failed: ${err.code ?? err.name}`);
      response.destroy();
    });
  });

  server.on('error', err => {
    console.error(`test-crm could not start: ${err.code ?? err.name}`);
    process.exitCode = 1;
  });

  server.listen(PORT, HOST, () => {
    console.log(
      `test-crm listens on http://${HOST}:${PORT}${ENDPOINT_PATH}, mode "${mode}". Fictional data only.`
    );
  });
};

start();
