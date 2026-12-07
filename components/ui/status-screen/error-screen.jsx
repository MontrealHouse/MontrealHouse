function ErrorScreen({ copy, digest, homeComponent: HomeLink = 'a', onRetry }) {
  return (
    <main>
      <h1>{copy.title}</h1>
      {digest ? <p>{digest}</p> : null}
      <button type="button" onClick={() => onRetry()}>
        {copy.retry}
      </button>
      <HomeLink href="/">{copy.home}</HomeLink>
    </main>
  );
}

export { ErrorScreen };
