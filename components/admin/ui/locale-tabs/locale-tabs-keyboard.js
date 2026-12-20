import { findItemForKey } from '@/lib/ui/focus';

const TAB_SELECTOR = '[role="tab"]';

const findTabForKey = event => findItemForKey(event, TAB_SELECTOR);

export { findTabForKey };
