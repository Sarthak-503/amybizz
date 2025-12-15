import { CAPABILITY_LINK_HREF, NavigationLink, COMPONENT } from '@/types';

export const capabilityLinks: NavigationLink[] = [
  {
    id: 1,
    href: CAPABILITY_LINK_HREF.ISO_CERTIFICATE,
    for: COMPONENT.FOOTER,
    key: 'isoCertificate',
    active: false,
    priority: 1,
  },
  {
    id: 2,
    href: CAPABILITY_LINK_HREF.VISION,
    for: COMPONENT.FOOTER,
    key: 'vision',
    active: false,
    priority: 2,
  },
  {
    id: 3,
    href: CAPABILITY_LINK_HREF.PRODUCTS,
    for: COMPONENT.FOOTER,
    key: 'products',
    active: true,
    priority: 3,
  },
];
