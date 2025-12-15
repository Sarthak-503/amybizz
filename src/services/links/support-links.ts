import { SUPPORT_LINK_HREF, NavigationLink, COMPONENT } from '@/types';

export const supportLinks: NavigationLink[] = [
  {
    id: 1,
    href: SUPPORT_LINK_HREF.PRIVACY_POLICY,
    for: COMPONENT.FOOTER,
    key: 'privacyPolicy',
    active: true,
    priority: 1,
  },
  {
    id: 2,
    href: SUPPORT_LINK_HREF.TERMS_OF_USE,
    for: COMPONENT.FOOTER,
    key: 'termsOfUse',
    active: true,
    priority: 2,
  },
];
