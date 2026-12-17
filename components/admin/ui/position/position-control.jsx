'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useActionState, useEffect, useRef, useState } from 'react';

import { PositionSelect } from '@/components/admin/ui/position/position-select';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { IconSize } from '@/components/ui/icon/icon-size';
import { AdminMessages } from '@/lib/admin/messages';
import { PositionField } from '@/lib/validation/position-field';

function PositionControl({
  action,
  count,
  id,
  itemName,
  orderSignature,
  position,
}) {
  const translate = useTranslations(AdminMessages.TABLE.namespace);
  const router = useRouter();
  const formRef = useRef(null);
  const isFocusPendingRef = useRef(false);
  const [choice, setChoice] = useState(null);

  if (choice && choice.orderSignature !== orderSignature) {
    setChoice(null);
  }

  const moveAction = async (previousOutcome, formData) => {
    const result = await action(previousOutcome, formData);

    isFocusPendingRef.current = result.ok;

    if (!result.ok) {
      router.refresh();
    }

    return { choice, count, isMoved: result.ok, orderSignature };
  };

  const [outcome, formAction, isPending] = useActionState(moveAction, null);
  const currentChoice =
    choice?.orderSignature === orderSignature ? choice : null;
  const selectedPosition = currentChoice?.position ?? position;
  const isChanged = selectedPosition !== position;
  const isFailed =
    currentChoice !== null &&
    outcome?.isMoved === false &&
    outcome.choice === currentChoice;
  const announcement = outcome?.isMoved
    ? translate('moved', {
        position: outcome.choice.position,
        count: outcome.count,
      })
    : '';
  const moveLabel = translate('moveLabel', {
    name: itemName,
    position: selectedPosition,
  });

  useEffect(() => {
    if (
      isFocusPendingRef.current &&
      outcome?.isMoved &&
      outcome.orderSignature !== orderSignature
    ) {
      isFocusPendingRef.current = false;
      formRef.current?.elements.namedItem(PositionField.POSITION)?.focus();
    }
  }, [orderSignature, outcome]);

  const handleChange = nextPosition => {
    setChoice({ orderSignature, position: nextPosition });
  };

  return (
    <form
      ref={formRef}
      action={formAction}
      className="flex flex-wrap items-center gap-layout-8"
    >
      <input type="hidden" name={PositionField.ID} value={id} />
      <input
        type="hidden"
        name={PositionField.ORDER_SIGNATURE}
        value={orderSignature}
      />
      <PositionSelect
        name={PositionField.POSITION}
        label={translate('positionLabel', { name: itemName })}
        isLabelHidden
        fieldClassName="w-layout-72"
        count={count}
        value={selectedPosition}
        onChange={handleChange}
      />
      <Button
        type="submit"
        variant={ButtonVariant.ICON}
        disabled={!isChanged}
        isPending={isPending}
        aria-label={moveLabel}
        title={translate('move')}
      >
        <AdminIcon name={AdminIconName.CHECK} size={IconSize.SIZE_18} />
      </Button>
      {isFailed ? (
        <p role="alert" className="basis-full text-fine text-foreground">
          {translate('moveFailed')}
        </p>
      ) : null}
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </form>
  );
}

export { PositionControl };
