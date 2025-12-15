import { COMPONENT, NavigationLink, LINK_HREF } from '@/types';

export const navbarLinks: NavigationLink[] = [
  {
    id: 1,
    href: LINK_HREF.HOME,
    key: 'homeLink',
    for: COMPONENT.BOTH,
    active: true,
    priority: 1,
  },
  {
    id: 2,
    href: LINK_HREF.ABOUT_US,
    for: COMPONENT.BOTH,
    key: 'aboutUsLink',
    active: true,
    priority: 2,
  },
  {
    id: 3,
    href: LINK_HREF.SERVICES,
    for: COMPONENT.BOTH,
    key: 'servicesLink',
    active: true,
    priority: 3,
  },
];
