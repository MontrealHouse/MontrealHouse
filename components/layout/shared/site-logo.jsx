const LOGO_WIDTH = 472.96;
const LOGO_HEIGHT = 97.87;

function SiteLogo({ className }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}
    >
      <use href="/icons/sprite.svg#logo" />
    </svg>
  );
}

export { SiteLogo };
