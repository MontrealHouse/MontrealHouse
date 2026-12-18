const NEWS_PATH_PREFIX = '/news/';

const toNewsHref = slug => `${NEWS_PATH_PREFIX}${slug}`;

const isNewsHref = pathname => pathname.startsWith(NEWS_PATH_PREFIX);

export { isNewsHref, toNewsHref };
