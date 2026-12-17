import { FIRST_PAGE } from '@/lib/validation/table/table-limits';
import { TableQueryParam } from '@/lib/validation/table/table-query-param';

const isDefaultValue = (name, value) =>
  value === '' || (name === TableQueryParam.PAGE && value === FIRST_PAGE);

const getTableHref = (basePath, query, changes) => {
  const values = Object.entries({ ...query, ...changes }).filter(
    ([name, value]) => !isDefaultValue(name, value)
  );
  const search = new URLSearchParams(values).toString();

  return search ? `${basePath}?${search}` : basePath;
};

export { getTableHref };
