import 'server-only';

const audit = (client, { userId, entity, entityId, action, diff }) =>
  client.auditLog.create({
    data: { userId, entity, entityId, action, diff },
  });

export { audit };
