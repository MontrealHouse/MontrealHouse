import { Select } from '@/components/ui/select/select';

const FIRST_POSITION = 1;

const toPositions = count =>
  Array.from({ length: count }, (_, index) => index + FIRST_POSITION);

function PositionSelect({ count, onChange, value, ...props }) {
  const handleChange = event => {
    onChange(Number(event.target.value));
  };

  return (
    <Select {...props} value={String(value)} onChange={handleChange}>
      {toPositions(count).map(position => (
        <option key={position} value={position}>
          {position}
        </option>
      ))}
    </Select>
  );
}

export { PositionSelect };
