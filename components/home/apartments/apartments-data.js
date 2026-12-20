const APARTMENTS_BLOCK_NUMBER = '03';
const APARTMENTS_ACTIONS_KEY = 'actions';
const APARTMENT_CATALOGUE_URL = 'https://montreal.ua/kupit-kvartiru';
const APARTMENTS_TILES = [
  {
    key: 'plan50',
    number: '01',
    roomType: 'oneRoom',
    section: 4,
    travel: '-54px',
    image: {
      src: '/images/landing/apartments/plan14.webp',
      width: 700,
      height: 550,
    },
  },
  {
    key: 'plan66',
    number: '02',
    roomType: 'twoRooms',
    section: 2,
    travel: '72px',
    isLight: true,
    isStaggered: true,
    image: {
      src: '/images/landing/apartments/plan6-3d.webp',
      width: 1100,
      height: 930,
    },
  },
  { key: APARTMENTS_ACTIONS_KEY, travel: '-18px' },
  {
    key: 'plan88',
    number: '03',
    roomType: 'twoRooms',
    section: 1,
    travel: '90px',
    isStaggered: true,
    image: {
      src: '/images/landing/apartments/plan13.webp',
      width: 578,
      height: 550,
    },
  },
];

export {
  APARTMENT_CATALOGUE_URL,
  APARTMENTS_ACTIONS_KEY,
  APARTMENTS_BLOCK_NUMBER,
  APARTMENTS_TILES,
};
