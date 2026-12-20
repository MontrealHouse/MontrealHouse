import { createNavigation } from 'next-intl/navigation';

import { routing } from './routing';

const { Link, getPathname, usePathname } = createNavigation(routing);

export { getPathname, Link, usePathname };
