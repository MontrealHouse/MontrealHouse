const toFixedFilter = (tableT, param, values) => ({
  param,
  label: tableT(`filters.${param}.label`),
  options: Object.values(values).map(value => ({
    value,
    label: tableT(`filters.${param}.${value}`),
  })),
});

export { toFixedFilter };
