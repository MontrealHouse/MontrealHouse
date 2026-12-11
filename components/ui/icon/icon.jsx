import {
  ChevronDown,
  CircleCheck,
  CircleX,
  CloudUpload,
  EllipsisVertical,
  Image,
  Info,
  Plus,
  Trash,
  TriangleAlert,
  X,
} from 'lucide-react';

import { IconName } from '@/components/ui/icon/icon-name';
import { ICON_SIZE_CLASSES, IconSize } from '@/components/ui/icon/icon-size';
import { cn } from '@/lib/cn';

const ICON_COMPONENTS = {
  [IconName.CHEVRON_DOWN]: ChevronDown,
  [IconName.CLOSE]: X,
  [IconName.PLUS]: Plus,
  [IconName.CIRCLE_CHECK]: CircleCheck,
  [IconName.INFO]: Info,
  [IconName.TRIANGLE_ALERT]: TriangleAlert,
  [IconName.CIRCLE_X]: CircleX,
  [IconName.UPLOAD]: CloudUpload,
  [IconName.IMAGE]: Image,
  [IconName.TRASH]: Trash,
  [IconName.ELLIPSIS_VERTICAL]: EllipsisVertical,
};

const DEFAULT_ICON_SIZE = IconSize.SIZE_24;
const DIRECTIONAL_ICONS = new Set([IconName.CHEVRON_DOWN]);

function Icon({ className, label, name, ref, size = DEFAULT_ICON_SIZE }) {
  const LucideIcon = Object.hasOwn(ICON_COMPONENTS, name)
    ? ICON_COMPONENTS[name]
    : null;
  if (!LucideIcon) {
    throw new Error(`Unknown icon: ${name}`);
  }

  const iconProps = {
    ref,
    strokeWidth: 1.7,
    role: label ? 'img' : undefined,
    'aria-label': label,
    'aria-hidden': label ? undefined : true,
    className: cn(
      'inline-block shrink-0',
      ICON_SIZE_CLASSES[size],
      DIRECTIONAL_ICONS.has(name) && 'rtl:-scale-x-100',
      className
    ),
  };

  return <LucideIcon {...iconProps} />;
}

export { Icon };
