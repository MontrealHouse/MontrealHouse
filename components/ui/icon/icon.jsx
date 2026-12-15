import { IconName } from '@/components/ui/icon/icon-name';
import {
  ICON_SIZE_CLASSES,
  ICON_SIZE_PIXELS,
  IconSize,
} from '@/components/ui/icon/icon-size';
import { IconStroke } from '@/components/ui/icon/icon-stroke';
import { cn } from '@/lib/cn';
import { requireEntry } from '@/lib/helpers/require-entry';

const SPRITE_PATH = '/icons/sprite.svg';
const DEFAULT_ICON_SIZE = IconSize.SIZE_18;
const SPRITE_IDS = Object.fromEntries(
  Object.values(IconName).map(id => [id, id])
);

function Icon({
  className,
  label,
  name,
  size = DEFAULT_ICON_SIZE,
  stroke = IconStroke.REGULAR,
}) {
  const id = requireEntry(SPRITE_IDS, name, 'icon');
  const pixels = ICON_SIZE_PIXELS[size];
  const role = label ? 'img' : undefined;
  const isHidden = label ? undefined : true;

  return (
    <svg
      width={pixels}
      height={pixels}
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="square"
      strokeLinejoin="miter"
      role={role}
      aria-label={label}
      aria-hidden={isHidden}
      className={cn(
        'inline-block shrink-0',
        ICON_SIZE_CLASSES[size],
        className
      )}
    >
      <use href={`${SPRITE_PATH}#${id}`} />
    </svg>
  );
}

export { Icon };
