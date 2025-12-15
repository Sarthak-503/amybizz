import { RESOURCES_LINK_HREF, NavigationLink, COMPONENT } from '@/types';

export const resourcesLinks: NavigationLink[] = [
  // {
  //   id: 1,
  //   href: RESOURCES_LINK_HREF.TERMS_AND_CONDITIONS,
  //   for: COMPONENT.FOOTER,
  //   key: 'termsAndConditions',
  //   active: true,
  //   priority: 1,
  // },
  {
    id: 2,
    href: RESOURCES_LINK_HREF.PRIVACY_POLICY,
    for: COMPONENT.FOOTER,
    key: 'privacyPolicy',
    active: true,
    priority: 2,
  },
];
