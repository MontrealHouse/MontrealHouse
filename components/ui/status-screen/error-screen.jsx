import { Heading1 } from '@/components/ui/heading-1/heading-1';

function ErrorScreen({ copy, digest, homeComponent: HomeLink = 'a', onRetry }) {
  return (
    <main id="main" tabIndex={-1} className="scroll-mt-header">
      <Heading1>{copy.title}</Heading1>
      {digest ? <p>{digest}</p> : null}
      {onRetry ? (
        <button type="button" onClick={onRetry}>
          {copy.retry}
        </button>
      ) : null}
      <HomeLink href="/">{copy.home}</HomeLink>
    </main>
  );
}

export { ErrorScreen };
