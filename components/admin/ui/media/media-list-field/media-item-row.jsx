import { useTranslations } from 'next-intl';

import { MediaCard } from '@/components/admin/ui/media/media-card/media-card';
import { MediaCardActions } from '@/components/admin/ui/media/media-card/media-card-actions';
import { MediaCardSummary } from '@/components/admin/ui/media/media-card/media-card-summary';
import { DropPosition } from '@/components/admin/ui/media/media-list-field/drop-position';
import { PositionSelect } from '@/components/admin/ui/position/position-select';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Badge } from '@/components/ui/badge/badge';
import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { IconSize } from '@/components/ui/icon/icon-size';
import { AdminMessages } from '@/lib/admin/messages';
import { cn } from '@/lib/cn';
import { ERROR_MESSAGES_NAMESPACE } from '@/lib/i18n/error-messages';
import { MediaField } from '@/lib/validation/media/media-field';

const FIRST_POSITION = 1;
const COVER_INDEX = 0;

const DROP_LINE_CLASSES = {
  [DropPosition.BEFORE]:
    'before:absolute before:start-0 before:end-0 before:-top-[7px] before:border-t-2 before:border-primary',
  [DropPosition.AFTER]:
    'after:absolute after:start-0 after:end-0 after:-bottom-[7px] after:border-t-2 after:border-primary',
};

const HANDLE_ICON = (
  <AdminIcon name={AdminIconName.ELLIPSIS_VERTICAL} size={IconSize.SIZE_24} />
);

function MediaItemRow({
  children,
  count,
  dragHandleProps,
  dragItemProps,
  dropPosition,
  hiddenFieldNames,
  index,
  isDragging,
  isLocked = false,
  isOpen,
  isUploading = false,
  item,
  onMove,
  onRemove,
  onToggle,
  preview,
  removeLabel,
  summary,
  toggleLabel,
}) {
  const translate = useTranslations(AdminMessages.NEWS_MEDIA.namespace);
  const translateErrors = useTranslations(ERROR_MESSAGES_NAMESPACE);
  const fields = item.getFieldset();
  const textFields = fields[MediaField.ACCESSIBLE_TEXT].getFieldset();
  const mediaType = fields[MediaField.TYPE].initialValue;
  const hiddenErrorKey = hiddenFieldNames
    .map(fieldName => fields[fieldName].errors?.[0])
    .find(Boolean);
  const hiddenErrorText = hiddenErrorKey
    ? translateErrors(hiddenErrorKey)
    : null;
  const isCover = index === COVER_INDEX;
  const isFrozen = isUploading || isLocked;
  const handleProps = isFrozen ? undefined : dragHandleProps;
  const dragBorderClassName = isDragging
    ? 'border-dashed border-primary'
    : undefined;

  const handlePositionChange = position => {
    onMove(index, position - FIRST_POSITION);
  };

  const handleRemove = () => {
    onRemove(index);
  };

  const handleToggle = () => {
    onToggle(item.key);
  };

  const handle = (
    <span
      {...handleProps}
      aria-hidden="true"
      className={cn(
        'flex w-layout-44 shrink-0 cursor-grab justify-center self-stretch text-foreground active:cursor-grabbing pointer-coarse:hidden',
        isFrozen && 'cursor-not-allowed opacity-45'
      )}
    >
      <span className="flex h-layout-80 items-center">{HANDLE_ICON}</span>
    </span>
  );

  const coverBadge = isCover ? (
    <Badge variant={BadgeVariant.BRAND} className="bg-primary text-on-primary">
      {translate('cover')}
    </Badge>
  ) : null;

  const notice = hiddenErrorText ? (
    <p role="alert" className="text-fine text-field-error">
      {hiddenErrorText}
    </p>
  ) : null;

  const cardSummary = (
    <MediaCardSummary
      {...summary}
      isOpen={isOpen}
      nameBadge={coverBadge}
      notice={notice}
      textFields={textFields}
    />
  );

  const positionSelect = (
    <PositionSelect
      id={`${item.id}-position`}
      label={translate('position')}
      className="w-layout-64"
      disabled={isFrozen}
      count={count}
      value={index + FIRST_POSITION}
      onChange={handlePositionChange}
    />
  );

  const actions = (
    <MediaCardActions
      isDisabled={isFrozen}
      isOpen={isOpen}
      onRemove={handleRemove}
      onToggle={handleToggle}
      removeLabel={removeLabel}
      toggleLabel={toggleLabel}
    />
  );

  return (
    <li
      {...dragItemProps}
      className={cn('relative', DROP_LINE_CLASSES[dropPosition])}
    >
      {hiddenFieldNames.map(fieldName => (
        <input
          key={fields[fieldName].key}
          type="hidden"
          name={fields[fieldName].name}
          defaultValue={fields[fieldName].defaultValue}
        />
      ))}
      <MediaCard
        actions={actions}
        className={dragBorderClassName}
        controls={positionSelect}
        isOpen={isOpen}
        leading={handle}
        preview={preview}
        summary={cardSummary}
        type={mediaType}
      >
        {children}
      </MediaCard>
    </li>
  );
}

export { MediaItemRow };
