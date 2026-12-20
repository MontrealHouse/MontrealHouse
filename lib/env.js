const isProduction = process.env.NODE_ENV === 'production';

const requireEnv = name => {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable ${name}`);
  }

  return value;
};

export { isProduction, requireEnv };
