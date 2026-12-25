import { getTranslations } from 'next-intl/server';

const getPageMetadata = async (messages, titleKey) => {
  const translate = await getTranslations(messages);

  return { title: translate(titleKey) };
};

export { getPageMetadata };
