function FeatureTile({ tile, translate }) {
  const titleClassName = tile.isWide
    ? 'text-card-title-large'
    : 'text-card-title';

  return (
    <div className="flex h-full flex-col justify-between p-layout-12 lg:p-layout-18 xl:p-layout-24">
      <span className="text-label tabular-nums">{tile.number}</span>
      <h3 className={titleClassName} style={{ maxInlineSize: '14ch' }}>
        {translate(`mosaic.features.${tile.key}`)}
      </h3>
    </div>
  );
}

export { FeatureTile };
