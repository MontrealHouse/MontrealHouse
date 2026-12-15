function ErrorScreen({ copy, digest, homeComponent: HomeLink = 'a', onRetry }) {
  return (
    <main id="main" tabIndex={-1} className="scroll-mt-header">
      <h1>{copy.title}</h1>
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
