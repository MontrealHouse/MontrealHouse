const TileSize = {
  QUARTER: 'quarter',
  HALF: 'half',
  LARGE: 'large',
  FULL: 'full',
};

const FEW_PHOTOS_LIMIT = 5;
const FIRST_GROUP_SIZE = 5;
const ROW_LENGTH = 4;
const ONE_PHOTO = 1;
const THREE_PHOTOS = 3;
const TWO_PHOTOS = 2;
const EVEN_DIVISOR = 2;

const TILE_CLASSES = {
  [TileSize.QUARTER]: 'md:col-span-2',
  [TileSize.HALF]: 'md:col-span-4',
  [TileSize.LARGE]: 'col-span-2 md:col-span-4 md:row-span-2 md:aspect-auto',
  [TileSize.FULL]: 'col-span-2 md:col-span-8 md:aspect-5/2',
};

const EVEN_LAST_CLASS = 'col-span-2';

const getFewPhotosTileSize = (index, count) => {
  if (count === ONE_PHOTO) {
    return TileSize.FULL;
  }

  return count === THREE_PHOTOS && index === 0 ? TileSize.FULL : TileSize.HALF;
};

const getLastRowTileSize = (leftoverCount, positionInLastRow) => {
  if (leftoverCount === ONE_PHOTO) {
    return TileSize.FULL;
  }

  if (leftoverCount === TWO_PHOTOS) {
    return TileSize.HALF;
  }

  return positionInLastRow === 0 ? TileSize.HALF : TileSize.QUARTER;
};

const getTileSize = (index, count) => {
  if (count < FEW_PHOTOS_LIMIT) {
    return getFewPhotosTileSize(index, count);
  }

  if (index === 0) {
    return TileSize.LARGE;
  }

  if (index < FIRST_GROUP_SIZE) {
    return TileSize.QUARTER;
  }

  const leftoverCount = (count - FIRST_GROUP_SIZE) % ROW_LENGTH;
  const positionInLastRow = index - (count - leftoverCount);

  return positionInLastRow < 0
    ? TileSize.QUARTER
    : getLastRowTileSize(leftoverCount, positionInLastRow);
};

const getTileClassName = (index, count) => {
  const isEvenLast = count % EVEN_DIVISOR === 0 && index === count - 1;

  return [
    TILE_CLASSES[getTileSize(index, count)],
    isEvenLast && EVEN_LAST_CLASS,
  ]
    .filter(Boolean)
    .join(' ');
};

export { getTileClassName };
