import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { AnalyticsEvent } from '@/lib/analytics/events';

function MessengerPanel({
  id,
  isOpen,
  channels,
  firstChannelRef,
  label,
  closeLabel,
  onClose,
}) {
  return (
    <div
      id={id}
      hidden={!isOpen}
      className="absolute inset-x-0 inset-be-full max-h-[60dvh] overflow-y-auto overscroll-contain border-bs border-blush/40 bg-brown px-(--page-padding) py-layout-24 text-blush shadow-floating min-[72rem]:inset-s-auto min-[72rem]:inset-e-[calc(100%+var(--spacing-layout-12))] min-[72rem]:inset-be-0 min-[72rem]:w-80 min-[72rem]:border min-[72rem]:px-layout-24"
    >
      <div className="mb-layout-12 flex items-center justify-between gap-layout-12">
        <p className="text-xl font-medium">{label}</p>
        <button
          type="button"
          aria-label={closeLabel}
          className="grid size-layout-44 cursor-pointer place-items-center focus-visible:-outline-offset-4 focus-visible:outline-blush"
          onClick={onClose}
        >
          <Icon name={IconName.CLOSE} />
        </button>
      </div>
      <ul role="list">
        {channels.map(({ href, label: channel, isWeb }, index) => {
          const channelRef = index === 0 ? firstChannelRef : undefined;
          const target = isWeb ? '_blank' : undefined;
          const rel = isWeb ? 'noopener' : undefined;

          return (
            <li key={href} className="border-bs border-blush/40">
              <a
                ref={channelRef}
                href={href}
                target={target}
                rel={rel}
                data-track={AnalyticsEvent.MESSENGER_CLICK}
                className="flex min-h-layout-52 items-center justify-between gap-layout-8 wrap-anywhere underline-offset-4 hover:underline focus-visible:-outline-offset-4 focus-visible:outline-blush"
              >
                {channel}
                <Icon name={IconName.ARROW} />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export { MessengerPanel };
