import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading3 } from '@/components/ui/heading-3/heading-3';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { cn } from '@/lib/cn';
import { SOCIAL_LINKS } from '@/lib/site/social-links';

import styles from './news-empty.module.css';

function NewsEmptyMessage({ socialLabel, text, title }) {
  return (
    <>
      <Heading3
        className={cn(
          styles.rise,
          styles.title,
          'mb-heading-text max-w-[14em] text-card-title-large'
        )}
      >
        {title}
      </Heading3>
      <p
        className={cn(
          styles.rise,
          styles.text,
          'max-w-[42ch] text-body-small text-mauve md:text-body'
        )}
      >
        {text}
      </p>
      <ul
        role="list"
        aria-label={socialLabel}
        className={cn(
          styles.rise,
          styles.links,
          'mt-auto flex flex-wrap gap-x-layout-16 pt-layout-16 md:pt-layout-24 lg:gap-x-layout-24 lg:pt-layout-36 xl:gap-x-layout-32 xl:pt-layout-48'
        )}
      >
        {SOCIAL_LINKS.map(({ href, label }) => (
          <li key={href}>
            <LinkButton href={href} variant={ButtonVariant.TEXT} hasArrow>
              {label}
            </LinkButton>
          </li>
        ))}
      </ul>
    </>
  );
}

export { NewsEmptyMessage };
