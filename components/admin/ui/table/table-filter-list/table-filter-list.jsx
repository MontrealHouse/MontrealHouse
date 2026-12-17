'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

import { TEXT_ACTION_CLASSES } from '@/components/admin/ui/action-classes';
import { useTableFocus } from '@/components/admin/ui/table/table-focus/use-table-focus';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { Select } from '@/components/ui/select/select';

const CLEAR_ONE_CLASSES =
  'absolute inset-y-0 end-layout-28 my-auto grid size-icon-24 place-items-center text-muted transition-colors duration-control ease-smooth hover:text-foreground';

const renderClearOne = (filter, requestResultCountFocus) =>
  filter.clearHref ? (
    <Link
      href={filter.clearHref}
      aria-label={filter.clearLabel}
      className={CLEAR_ONE_CLASSES}
      onNavigate={requestResultCountFocus}
    >
      <AdminIcon name={AdminIconName.CLOSE} size={IconSize.SIZE_16} />
    </Link>
  ) : null;

function TableFilterList({ allLabel, clearHref, clearLabel, filters, query }) {
  const listRef = useRef(null);
  const { requestFieldFocus, requestResultCountFocus, restoreFocus } =
    useTableFocus();

  useEffect(() => {
    restoreFocus(listRef.current?.closest('form'));
  }, [restoreFocus]);

  const handleChange = event => {
    const { form, name, value } = event.target;

    if (value !== query[name]) {
      requestFieldFocus(name);
      form?.requestSubmit();
    }
  };

  return (
    <div ref={listRef} className="flex flex-wrap items-end gap-layout-16">
      {filters.map(filter => (
        <Select
          key={filter.param}
          defaultValue={query[filter.param]}
          endAction={renderClearOne(filter, requestResultCountFocus)}
          fieldClassName="w-admin-filter"
          label={filter.label}
          name={filter.param}
          onChange={handleChange}
        >
          <option value="">{filter.allLabel ?? allLabel}</option>
          {filter.options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      ))}
      {clearHref ? (
        <Link
          href={clearHref}
          className={TEXT_ACTION_CLASSES}
          onNavigate={requestResultCountFocus}
        >
          {clearLabel}
        </Link>
      ) : null}
    </div>
  );
}

export { TableFilterList };
