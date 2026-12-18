import 'server-only';

import { revalidatePath } from 'next/cache';

const PAGE_PATH_TYPE = 'page';
const PUBLIC_NEWS_PATHS = ['/[locale]', '/[locale]/news/[slug]'];

const revalidatePublicNewsPaths = () => {
  for (const path of PUBLIC_NEWS_PATHS) {
    revalidatePath(path, PAGE_PATH_TYPE);
  }
};

export { revalidatePublicNewsPaths };
