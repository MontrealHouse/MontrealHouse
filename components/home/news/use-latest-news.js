import { useEffect, useRef, useState } from 'react';

import { LatestNewsQueryField } from '@/lib/validation/news/latest-news-query-field';

const LATEST_NEWS_ROUTE = '/api/news/latest';
const ABORT_ERROR = 'AbortError';

const LoadStatus = {
  IDLE: 'idle',
  LOADING: 'loading',
  FAILED: 'failed',
};

const toCard = card => ({
  ...card,
  publishedOn: new Date(card.publishedOn),
  createdAt: new Date(card.createdAt),
});

const toCursorQuery = (locale, card) =>
  new URLSearchParams({
    [LatestNewsQueryField.LOCALE]: locale,
    [LatestNewsQueryField.PUBLISHED_ON]: card.publishedOn.toISOString(),
    [LatestNewsQueryField.CREATED_AT]: card.createdAt.toISOString(),
    [LatestNewsQueryField.ID]: card.id,
  }).toString();

const fetchNextPage = async (locale, lastCard, signal) => {
  const response = await fetch(
    `${LATEST_NEWS_ROUTE}?${toCursorQuery(locale, lastCard)}`,
    { signal }
  );
  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error(
      `Latest news request failed with status ${response.status}`
    );
  }

  return { news: result.data.news.map(toCard), hasMore: result.data.hasMore };
};

function useLatestNews({ initialHasMore, initialNews, locale }) {
  const [news, setNews] = useState(initialNews);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [status, setStatus] = useState(LoadStatus.IDLE);
  const cursorRef = useRef(initialHasMore ? initialNews.at(-1) : null);
  const requestRef = useRef(null);

  useEffect(() => () => requestRef.current?.abort(), []);

  const loadMore = async () => {
    const cursor = cursorRef.current;
    if (!cursor || requestRef.current) {
      return;
    }

    const controller = new AbortController();
    requestRef.current = controller;
    setStatus(LoadStatus.LOADING);

    try {
      const page = await fetchNextPage(locale, cursor, controller.signal);
      cursorRef.current = page.hasMore ? page.news.at(-1) : null;
      setNews(current => {
        const ids = new Set(current.map(card => card.id));

        return [...current, ...page.news.filter(card => !ids.has(card.id))];
      });
      setHasMore(page.hasMore);
      setStatus(LoadStatus.IDLE);
    } catch (err) {
      if (err.name !== ABORT_ERROR) {
        setStatus(LoadStatus.FAILED);
      }
    } finally {
      requestRef.current = null;
    }
  };

  return {
    news,
    hasMore,
    isLoading: status === LoadStatus.LOADING,
    hasFailed: status === LoadStatus.FAILED,
    loadMore,
  };
}

export { useLatestNews };
