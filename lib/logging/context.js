import 'server-only';

import { AsyncLocalStorage } from 'node:async_hooks';

const storage = new AsyncLocalStorage();

const runWithLogContext = (bindings, run) => storage.run(bindings, run);

const getLogContext = () => storage.getStore() ?? {};

export { getLogContext, runWithLogContext };
