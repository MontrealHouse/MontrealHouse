import { createSuccess, createValidationFailure } from '@/lib/errors/result';
import { toDetails } from '@/lib/errors/to-details';
import { getLatestPublishedNews } from '@/lib/news/published-queries';
import { withRoute } from '@/lib/server/with-route';
import { latestNewsQuerySchema } from '@/lib/validation/news/latest-news-query-schema';

const ROUTE_NAME = 'latest-news-route';

const readQuery = request =>
  Object.fromEntries(new URL(request.url).searchParams);

const handleLatestNews = async request => {
  const parsed = latestNewsQuerySchema.safeParse(readQuery(request));

  if (!parsed.success) {
    return createValidationFailure(toDetails(parsed.error));
  }

  const { locale, ...after } = parsed.data;

  return createSuccess(await getLatestPublishedNews(locale, after));
};

const GET = withRoute(ROUTE_NAME, handleLatestNews);

export { GET };
