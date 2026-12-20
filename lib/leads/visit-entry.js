import { LEAD_UTM_FIELDS } from '@/lib/validation/leads/lead-field';

const VISIT_ENTRY_KEY = 'montreal:visit-entry';
const NAVIGATION_ENTRY_TYPE = 'navigation';
const KEPT_NAVIGATION_TYPES = new Set(['reload', 'back_forward']);

const currentDocument = { labels: null };

const parseUrl = value => {
  try {
    return new URL(value);
  } catch {
    return null;
  }
};

const readPageLoad = () => {
  const [entry] = performance.getEntriesByType(NAVIGATION_ENTRY_TYPE);
  const referrer = parseUrl(document.referrer);

  return {
    type: entry?.type,
    url: parseUrl(entry?.name ?? window.location.href),
    isFromOurSite: referrer?.origin === window.location.origin,
  };
};

const toLabels = url =>
  Object.fromEntries(
    LEAD_UTM_FIELDS.map(name => [name, url?.searchParams.get(name) ?? null])
  );

const hasLabels = url =>
  LEAD_UTM_FIELDS.some(name => url?.searchParams.has(name));

const isNewEntry = ({ type, url, isFromOurSite }) =>
  !KEPT_NAVIGATION_TYPES.has(type) && (!isFromOurSite || hasLabels(url));

const readStoredLabels = () => {
  try {
    const value = sessionStorage.getItem(VISIT_ENTRY_KEY);

    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
};

const forgetStoredLabels = () => {
  try {
    sessionStorage.removeItem(VISIT_ENTRY_KEY);
  } catch {}
};

const storeLabels = labels => {
  try {
    sessionStorage.setItem(VISIT_ENTRY_KEY, JSON.stringify(labels));
  } catch {
    forgetStoredLabels();
  }
};

const recordVisitEntry = () => {
  const pageLoad = readPageLoad();

  if (!readStoredLabels() || isNewEntry(pageLoad)) {
    currentDocument.labels = toLabels(pageLoad.url);
    storeLabels(currentDocument.labels);
  }
};

const readVisitLabels = () =>
  currentDocument.labels ?? readStoredLabels() ?? toLabels(readPageLoad().url);

export { readVisitLabels, recordVisitEntry };
