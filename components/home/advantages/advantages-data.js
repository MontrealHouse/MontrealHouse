import { IconName } from '@/components/ui/icon/icon-name';

const ADVANTAGES_BLOCK_NUMBER = '02';
const ADVANTAGES_CARDS = [
  {
    key: 'concierge',
    number: '01',
    icon: IconName.CONCIERGE,
    src: '/images/landing/advantages/concierge.webp',
  },
  {
    key: 'parking',
    number: '02',
    icon: IconName.PARKING,
    src: '/images/landing/advantages/parking.webp',
  },
  {
    key: 'chargingStations',
    number: '03',
    icon: IconName.BOLT,
    src: '/images/landing/architecture/tower.webp',
  },
  {
    key: 'courtyard',
    number: '04',
    icon: IconName.COURT,
    src: '/images/landing/advantages/courtyard-day.webp',
    phonePosition: '80% 50%',
  },
  {
    key: 'childrensAreas',
    number: '05',
    icon: IconName.KIDS,
    src: '/images/landing/hero/courtyard.webp',
  },
  {
    key: 'accessControl',
    number: '06',
    icon: IconName.SHIELD,
    src: '/images/landing/hero/hero.webp',
  },
];

export { ADVANTAGES_BLOCK_NUMBER, ADVANTAGES_CARDS };
