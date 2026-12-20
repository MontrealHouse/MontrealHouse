const PHONE_NUMBER = '+38 044 334 63 08';
const PHONE_E164 = PHONE_NUMBER.replaceAll(' ', '');
const PHONE_HREF = `tel:${PHONE_E164}`;

export { PHONE_E164, PHONE_HREF, PHONE_NUMBER };
