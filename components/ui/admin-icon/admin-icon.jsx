import {
  ArrowUpRight,
  Bold,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  CircleX,
  CloudUpload,
  EllipsisVertical,
  EyeOff,
  Heading2,
  Heading3,
  Image,
  Info,
  LayoutDashboard,
  Link,
  List,
  ListOrdered,
  LogOut,
  Newspaper,
  Palette,
  Pencil,
  Plus,
  Tags,
  TextQuote,
  Trash,
  TriangleAlert,
  Undo2,
  Users,
  X,
} from 'lucide-react';

import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { ICON_SIZE_CLASSES, IconSize } from '@/components/ui/icon/icon-size';
import { cn } from '@/lib/cn';
import { requireEntry } from '@/lib/helpers/require-entry';

const ICON_COMPONENTS = {
  [AdminIconName.CHEVRON_DOWN]: ChevronDown,
  [AdminIconName.CLOSE]: X,
  [AdminIconName.PLUS]: Plus,
  [AdminIconName.CIRCLE_CHECK]: CircleCheck,
  [AdminIconName.INFO]: Info,
  [AdminIconName.TRIANGLE_ALERT]: TriangleAlert,
  [AdminIconName.CIRCLE_X]: CircleX,
  [AdminIconName.UPLOAD]: CloudUpload,
  [AdminIconName.IMAGE]: Image,
  [AdminIconName.TRASH]: Trash,
  [AdminIconName.ELLIPSIS_VERTICAL]: EllipsisVertical,
  [AdminIconName.BOLD]: Bold,
  [AdminIconName.LINK]: Link,
  [AdminIconName.HEADING_2]: Heading2,
  [AdminIconName.HEADING_3]: Heading3,
  [AdminIconName.LIST]: List,
  [AdminIconName.LIST_ORDERED]: ListOrdered,
  [AdminIconName.TEXT_QUOTE]: TextQuote,
  [AdminIconName.PENCIL]: Pencil,
  [AdminIconName.CHECK]: Check,
  [AdminIconName.CHEVRON_LEFT]: ChevronLeft,
  [AdminIconName.CHEVRON_RIGHT]: ChevronRight,
  [AdminIconName.DASHBOARD]: LayoutDashboard,
  [AdminIconName.TAGS]: Tags,
  [AdminIconName.USERS]: Users,
  [AdminIconName.PALETTE]: Palette,
  [AdminIconName.LOG_OUT]: LogOut,
  [AdminIconName.CIRCLE_ALERT]: CircleAlert,
  [AdminIconName.NEWSPAPER]: Newspaper,
  [AdminIconName.ARROW_UP_RIGHT]: ArrowUpRight,
  [AdminIconName.UNDO_2]: Undo2,
  [AdminIconName.EYE_OFF]: EyeOff,
};

const DEFAULT_ICON_SIZE = IconSize.SIZE_24;
const ICON_STROKE_WIDTH = 1.7;

function AdminIcon({ className, label, name, ref, size = DEFAULT_ICON_SIZE }) {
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

export { AdminIcon };
