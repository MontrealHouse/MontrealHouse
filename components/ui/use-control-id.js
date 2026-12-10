import { useId } from 'react';

function useControlId(id) {
  const generatedId = useId();

  return id ?? generatedId;
}

export { useControlId };
