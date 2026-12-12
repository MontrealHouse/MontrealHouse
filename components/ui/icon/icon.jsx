import {
  Bold,
  ChevronDown,
  CircleCheck,
  CircleX,
  CloudUpload,
  EllipsisVertical,
  Heading2,
  Heading3,
  Image,
  Info,
  Link,
  List,
  ListOrdered,
  Plus,
  TextQuote,
  Trash,
  TriangleAlert,
  X,
} from 'lucide-react';

import { IconName } from '@/components/ui/icon/icon-name';
import { ICON_SIZE_CLASSES, IconSize } from '@/components/ui/icon/icon-size';
import { cn } from '@/lib/cn';
import { requireEntry } from '@/lib/helpers/require-entry';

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
  [IconName.BOLD]: Bold,
  [IconName.LINK]: Link,
  [IconName.HEADING_2]: Heading2,
  [IconName.HEADING_3]: Heading3,
  [IconName.LIST]: List,
  [IconName.LIST_ORDERED]: ListOrdered,
  [IconName.TEXT_QUOTE]: TextQuote,
};

const DEFAULT_ICON_SIZE = IconSize.SIZE_24;
const ICON_STROKE_WIDTH = 1.7;

function Icon({ className, label, name, ref, size = DEFAULT_ICON_SIZE }) {
  requireEntry(ICON_COMPONENTS, name, 'icon');
  const LucideIcon = ICON_COMPONENTS[name];

  const iconProps = {
    ref,
    strokeWidth: ICON_STROKE_WIDTH,
    role: label ? 'img' : undefined,
    'aria-label': label,
    'aria-hidden': label ? undefined : true,
    className: cn('inline-block shrink-0', ICON_SIZE_CLASSES[size], className),
  };

  return <LucideIcon {...iconProps} />;
}

export { Icon };
