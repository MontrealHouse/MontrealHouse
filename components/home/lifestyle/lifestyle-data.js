const LIFESTYLE_PARAGRAPH_KEYS = [
  'centralAddress',
  'dailyRoutes',
  'ownerAndInvestor',
  'longTermValue',
];

const LIFESTYLE_TILES = [
  { key: 'business', number: '01', photo: 'business' },
  { key: 'culture', number: '02', photo: 'culture', position: '50% 6%' },
  { key: 'gastronomy', number: '03', photo: 'gastronomy', position: '50% 66%' },
  { key: 'sports', number: '04', photo: 'sport' },
  { key: 'urbanRoutes', number: '05', photo: 'walkability' },
  { key: 'privacy', number: '06', photo: 'privacy' },
];

const LIFESTYLE_PHOTO = {
  root: '/images/landing/lifestyle/lifestyle-architecture-',
  width: 720,
  height: 960,
  sizes:
    '(min-width: 1280px) calc((100vw - 71px) / 6), (min-width: 1024px) calc((100vw - 55px) / 6), (min-width: 768px) calc((100vw - 36px) / 3), calc((100vw - 35px) / 2)',
};

export { LIFESTYLE_PARAGRAPH_KEYS, LIFESTYLE_PHOTO, LIFESTYLE_TILES };
