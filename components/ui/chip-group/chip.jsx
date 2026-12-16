import { PEER_FOCUS_RING_CLASS } from '@/components/ui/peer-focus-ring';
import { cn } from '@/lib/cn';

const CHIP_FACE_CLASS =
  'inline-flex min-h-layout-36 items-center border border-line px-layout-12 text-functional transition-colors duration-control ease-smooth peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background';

function Chip({ label, ...inputProps }) {
  return (
    <label className="relative">
      <input
        {...inputProps}
        type="radio"
        className="peer absolute inset-0 m-0 cursor-pointer opacity-0"
      />
      <span className={cn(CHIP_FACE_CLASS, PEER_FOCUS_RING_CLASS)}>
        {label}
      </span>
    </label>
  );
}

export { Chip };
