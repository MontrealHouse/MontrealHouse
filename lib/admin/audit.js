import 'server-only';

const audit = (client, { userId, entity, entityId, action, locale, diff }) =>
  client.auditLog.create({
    data: { userId, entity, entityId, action, locale, diff },
  });

export { audit };
