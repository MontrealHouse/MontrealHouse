'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

import {
  requestFieldFocus,
  requestResultCountFocus,
  restoreFilterFocus,
} from '@/components/admin/ui/table/table-filter-list/filter-focus';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { getButtonClasses } from '@/components/ui/button/button-classes';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { IconSize } from '@/components/ui/icon/icon-size';
import { Select } from '@/components/ui/select/select';

const CLEAR_ONE_CLASSES =
  'absolute inset-y-0 end-layout-28 my-auto grid size-icon-24 place-items-center text-muted transition-colors duration-control ease-smooth hover:text-foreground';

const CLEAR_ALL_CLASSES = getButtonClasses({
  className: 'min-h-layout-44',
  variant: ButtonVariant.TEXT,
});

const renderClearOne = filter =>
  filter.clearHref ? (
    <Link
      href={filter.clearHref}
      aria-label={filter.clearLabel}
      className={CLEAR_ONE_CLASSES}
      onClick={requestResultCountFocus}
    >
      <AdminIcon name={AdminIconName.CLOSE} size={IconSize.SIZE_16} />
    </Link>
  ) : null;

function TableFilterList({ allLabel, clearHref, clearLabel, filters, query }) {
  const listRef = useRef(null);

  useEffect(() => {
    restoreFilterFocus(listRef.current?.closest('form'));
  }, []);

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
          endAction={renderClearOne(filter)}
          fieldClassName="w-admin-filter"
          label={filter.label}
          name={filter.param}
          onChange={handleChange}
        >
          <option value="">{allLabel}</option>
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
          className={CLEAR_ALL_CLASSES}
          onClick={requestResultCountFocus}
        >
          {clearLabel}
        </Link>
      ) : null}
    </div>
  );
}

export { TableFilterList };
