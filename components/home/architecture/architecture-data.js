import { IconName } from '@/components/ui/icon/icon-name';

const ARCHITECTURE_PARAGRAPH_KEYS = ['design', 'distinctions'];
const MEDIA_ROOT = '/images/landing/architecture';
const HERO_MEDIA_ROOT = '/images/landing/hero';

const ARCHITECTURE_MOSAIC = [
  { kind: 'feature', key: 'cascadingLevels', number: '01', isWide: true },
  {
    kind: 'image',
    key: 'courtyard',
    caption: 'cascadingLevels',
    source: `${HERO_MEDIA_ROOT}/courtyard.webp`,
    position: '58% 55%',
    isWide: true,
  },
  { kind: 'figure', key: 'sections', icon: IconName.SECTIONS, value: 5 },
  { kind: 'figure', key: 'floors', icon: IconName.FLOORS, value: '11–20' },
  { kind: 'figure', key: 'apartments', icon: IconName.PLAN, value: 328 },
  {
    kind: 'image',
    key: 'tower',
    caption: 'panoramicGlazing',
    source: `${MEDIA_ROOT}/tower.webp`,
    position: '50% 30%',
  },
  {
    kind: 'image',
    key: 'livingRoom',
    caption: 'panoramicGlazing',
    source: `${MEDIA_ROOT}/view-spires.webp`,
  },
  { kind: 'feature', key: 'panoramicGlazing', number: '02' },
  {
    kind: 'image',
    key: 'terrace',
    caption: 'rooftopTerraces',
    source: `${HERO_MEDIA_ROOT}/terrace.webp`,
    position: '72% 50%',
  },
  { kind: 'feature', key: 'rooftopTerraces', number: '03' },
];

const ARCHITECTURE_AWARDS = [
  {
    key: 'europeanPropertyAwards',
    source: `${MEDIA_ROOT}/award-epa.webp`,
    width: 440,
    height: 1545,
    isRibbon: true,
  },
  {
    key: 'ibuild',
    source: `${MEDIA_ROOT}/award-ibuild.webp`,
    width: 800,
    height: 772,
  },
];

export {
  ARCHITECTURE_AWARDS,
  ARCHITECTURE_MOSAIC,
  ARCHITECTURE_PARAGRAPH_KEYS,
};
