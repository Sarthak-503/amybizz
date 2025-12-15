import { SocialMediaLinkItemType, SOCIALMEDIA_LINK_HREF } from '@/types';
import { Instagram, Facebook, SvgIconComponent } from '@mui/icons-material';
import React from 'react';

export const socialMediaLinks: Array<SocialMediaLinkItemType> = [
  {
    name: 'Facebook',
    href: SOCIALMEDIA_LINK_HREF.FACEBOOK,
    icon: Facebook as React.ElementType<SvgIconComponent>,
    active: true,
    priority: 1,
  },
  // {
  //   name: 'Twitter',
  //   href: SOCIALMEDIA_LINK_HREF.TWITTER,
  //   icon: Twitter as React.ElementType<SvgIconComponent>,
  //   active: true,
  //   priority: 2,
  // },
  {
    name: 'Instagram',
    href: SOCIALMEDIA_LINK_HREF.INSTAGRAM,
    icon: Instagram as React.ElementType<SvgIconComponent>,
    active: true,
    priority: 3,
  },
  // {
  //   name: 'LinkedIn',
  //   href: SOCIALMEDIA_LINK_HREF.LINKEDIN,
  //   icon: LinkedIn as React.ElementType<SvgIconComponent>,
  //   active: true,
  //   priority: 4,
  // },
];
