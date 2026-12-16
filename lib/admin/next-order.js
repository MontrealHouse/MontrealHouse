import 'server-only';

const FIRST_ORDER = 1;
const ORDER_STEP = 1;

const getNextOrder = async (client, model) => {
  const { _max } = await client[model].aggregate({ _max: { order: true } });

  return _max.order === null ? FIRST_ORDER : _max.order + ORDER_STEP;
};

export { getNextOrder };
