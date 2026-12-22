import 'server-only';

const MailSetting = {
  HOST: 'MAIL_HOST',
  PORT: 'MAIL_PORT',
  USER: 'MAIL_USER',
  PASSWORD: 'MAIL_PASSWORD',
  FROM: 'MAIL_FROM',
  TO: 'MAIL_TO',
};

const MIN_PORT = 1;
const MAX_PORT = 65535;
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);
const REQUIRED_SETTINGS = [MailSetting.HOST, MailSetting.FROM, MailSetting.TO];

const readSetting = name => process.env[name]?.trim() || null;

const readPort = () => {
  const port = Number(readSetting(MailSetting.PORT));

  return Number.isInteger(port) && port >= MIN_PORT && port <= MAX_PORT
    ? port
    : null;
};

const findMissingCredential = ({ isLocal, user, password }) => {
  if (Boolean(user) !== Boolean(password)) {
    return user ? MailSetting.PASSWORD : MailSetting.USER;
  }

  return user || isLocal ? null : MailSetting.USER;
};

const findMissingSetting = ({ port, isLocal, user, password }) => {
  const missing = REQUIRED_SETTINGS.find(name => !readSetting(name));

  if (missing) {
    return missing;
  }

  return port === null
    ? MailSetting.PORT
    : findMissingCredential({ isLocal, user, password });
};

const readConfig = () => {
  const host = readSetting(MailSetting.HOST);
  const port = readPort();
  const user = readSetting(MailSetting.USER);
  const password = readSetting(MailSetting.PASSWORD);
  const isLocal = LOCAL_HOSTS.has(host);
  const missingSetting = findMissingSetting({ port, isLocal, user, password });

  if (missingSetting) {
    return { config: null, missingSetting };
  }

  const config = {
    host,
    port,
    from: readSetting(MailSetting.FROM),
    to: readSetting(MailSetting.TO),
    isLocal,
    auth: user ? { user, pass: password } : null,
  };

  return { config, missingSetting: null };
};

export { readConfig };
