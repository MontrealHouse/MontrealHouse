import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';

function ButtonPreviewRow({ disabled = false, translate }) {
  return (
    <div className="flex flex-wrap items-center gap-layout-16">
      <Button variant={ButtonVariant.SOLID} hasArrow disabled={disabled}>
        {translate('buttons.solid')}
      </Button>
      <Button variant={ButtonVariant.OUTLINE} disabled={disabled}>
        {translate('buttons.outline')}
      </Button>
      <Button variant={ButtonVariant.LIGHT} hasArrow disabled={disabled}>
        {translate('buttons.light')}
      </Button>
      <Button variant={ButtonVariant.TEXT} hasArrow disabled={disabled}>
        {translate('buttons.text')}
      </Button>
      <Button
        variant={ButtonVariant.ICON}
        aria-label={translate('buttons.previous')}
        disabled={disabled}
      >
        <Icon name={IconName.WEST} />
      </Button>
      <Button
        variant={ButtonVariant.ICON_LIGHT}
        aria-label={translate('buttons.next')}
        disabled={disabled}
      >
        <Icon name={IconName.EAST} />
      </Button>
    </div>
  );
}

export { ButtonPreviewRow };
