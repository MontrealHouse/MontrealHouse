import { createNavigation } from 'next-intl/navigation';
import UnlocalizedLink from 'next/link';

import { routing } from './routing';

const { Link, getPathname, usePathname } = createNavigation(routing);

export { getPathname, Link, UnlocalizedLink, usePathname };
