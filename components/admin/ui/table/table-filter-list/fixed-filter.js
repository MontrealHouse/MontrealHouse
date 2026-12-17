const toFixedFilter = (translateTable, param, values) => ({
  param,
  label: translateTable(`filters.${param}.label`),
  options: Object.values(values).map(value => ({
    value,
    label: translateTable(`filters.${param}.${value}`),
  })),
});

export { toFixedFilter };
