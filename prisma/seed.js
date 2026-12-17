import {
  createCliClient,
  readConnectionString,
  requireLocalDatabase,
} from './cli-client.js';
import { seedNewsTypes } from './seed-news-types.js';

const main = async () => {
  const connectionString = readConnectionString();

  requireLocalDatabase(connectionString, 'seed');

  const db = createCliClient(connectionString);

  try {
    const { created, unchanged } = await seedNewsTypes(db);

    process.stdout.write(
      `News types: ${created} created, ${unchanged} unchanged.\n`
    );
  } finally {
    await db.$disconnect();
  }
};

try {
  await main();
} catch (error) {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
}
