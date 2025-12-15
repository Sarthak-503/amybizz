import React from 'react';
import { Box, Grid, Typography, Link, Stack, IconButton } from '@mui/material';
import Image from 'next/image';
import { COMPONENT, LINK_HREF, SocialMediaLinkItemType } from '@/types';
import useTranslation from '@/hooks/useTranslation';
import { transformFooterLinks } from '@/utils';
import {
  navbarLinks as navLinks,
  supportLinks,
  footerServicesLinks as servicesLinks,
  socialMediaLinks,
} from '@/services/links';
import { useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';
import { AMYBIZZ_URL, ENABLERO_URL } from '@/constants';
import { resourcesLinks } from '@/services/links/resources';

const Footer = () => {
  const sitemapUrl = `${AMYBIZZ_URL}/sitemap.xml`;
  const { sitemap, poweredby, enablero, privatelTd } = useTranslation({
    keys: ['sitemap', 'poweredby', 'enablero', 'privatelTd'],
    module: 'enablero',
  });
  const pathname = usePathname();
  const locale = useLocale();
  const translationKeys = [
    'aboutIcmcTitle',
    'ourCapability',
    'services',
    'company',
    'resources',
    ...navLinks
      .filter((link) => link.active)
      .filter(
        (link) => link.for === COMPONENT.BOTH || link.for === COMPONENT.FOOTER
      )
      .map((link) => link.key),
    ...supportLinks.map((link) => link.key),
    ...servicesLinks.map((link) => link.key),
    ...resourcesLinks.map((link) => link.key),
  ];

  const t = useTranslation({
    keys: translationKeys,
    module: 'footer',
  });

  // Transformer Functions
  const navbarLinks = transformFooterLinks(navLinks, t);
  const productLinks = transformFooterLinks(servicesLinks, t);
  const resourcesLink = transformFooterLinks(resourcesLinks, t);

  return (
    <Box
      component='footer'
      sx={{ borderTop: '1px solid #eee', bgcolor: 'whitesmoke', py: 6 }}
    >
      <Box mx={{ xs: 2, md: 7 }}>
        {/* Top Footer Section */}
        <Grid
          container
          spacing={{ xs: 3, md: 2 }}
          direction={{ xs: 'column', md: 'row' }}
        >
          {/* Logo & Description */}
          <Grid
            size={{ xs: 12, md: 5 }}
            // marginRight={{ xs: 0, md: 1 }}
          >
            <Box maxWidth={300}>
              {/* Set a max width for better control */}
              <Image
                src={'/assets/logo/amybizz.webp'}
                alt='Amybizz Logo'
                width={150}
                height={50}
              />
            </Box>
            <Typography
              variant='h6'
              color='text.main'
              mb={3}
              sx={{ maxWidth: 400, wordWrap: 'break-word' }}
            >
              {t.aboutIcmcTitle}
            </Typography>
            <Stack
              direction='row'
              spacing={2}
            >
              {socialMediaLinks.map((social: SocialMediaLinkItemType) => (
                <IconButton
                  key={social.name}
                  aria-label={social.name}
                  href={`${social.href}`}
                  target='_blank'
                  rel='noopener noreferrer'
                  sx={{
                    bgcolor: 'primary.main',
                    color: 'common.white',
                    '&:hover': { bgcolor: 'primary.main', color: 'black' },
                  }}
                >
                  {social.icon && React.createElement(social.icon)}
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* Company */}
          <Grid size={{ xs: 8, md: 2 }}>
            <Typography
              variant='h5'
              color='secondary.main'
              mb={2}
            >
              {t.company}
            </Typography>
            {navbarLinks.map((item, index) => (
              <Link
                key={index}
                href={`/${locale}${item.href}`}
                underline='none'
                color='secondary.main'
                display='block'
                my={0.7}
              >
                <Typography
                  sx={{
                    color:
                      pathname === `/${locale}${item.href}` ||
                      (item.href === LINK_HREF.HOME &&
                        pathname === `/${locale}`)
                        ? 'primary.main'
                        : 'text',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {item.text}
                </Typography>
              </Link>
            ))}
          </Grid>

          {/* Our Resources */}
          <Grid size={{ xs: 8, md: 2 }}>
            <Typography
              variant='h5'
              color='secondary.main'
              gutterBottom
            >
              {t.resources}
            </Typography>
            {resourcesLink.map((item, index) => (
              <Link
                key={index}
                href={`/${locale}${item.href}`}
                target='_blank'
                rel='noopener noreferrer'
                underline='none'
                color='secondary.main'
                display='block'
                mb={3}
                mt={2}
              >
                <Typography
                  sx={{
                    color:
                      pathname === `/${locale}${item.href}` ||
                      (item.href === LINK_HREF.HOME &&
                        pathname === `/${locale}`)
                        ? 'primary.main'
                        : 'text',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {item.text}
                </Typography>
              </Link>
            ))}
          </Grid>
          <Grid size={{ xs: 8, md: 3 }}>
            <Typography
              variant='h5'
              color='secondary.main'
              mb={2}
            >
              {t.services}
            </Typography>
            {productLinks.map((item, index) => (
              <Link
                key={index}
                href={`/${locale}${item.href}`}
                underline='none'
                color='secondary.main'
                display='block'
                my={0.7}
              >
                <Typography
                  sx={{
                    color:
                      pathname === `/${locale}${item.href}` ||
                      (item.href === LINK_HREF.HOME &&
                        pathname === `/${locale}`)
                        ? 'primary.main'
                        : 'text',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {item.text}
                </Typography>
              </Link>
            ))}
          </Grid>
        </Grid>

        {/* Bottom Footer Links */}
        {/* <Box
          mt={6}
          display='flex'
          gap={6}
          flexWrap='wrap'
        >
          {translatedSupportLinks.map((item, index) => (
            <Link
              key={index}
              href={`/${locale}${item.href}`}
              underline='none'
              color='secondary.light'
              display='block'
              mb={3}
              mt={2}
            >
              {item.text}
            </Link>
          ))}
        </Box> */}
        {/* Horizontal Line */}
        <Box sx={{ borderTop: '1px solid #ddd', my: 4 }} />

        {/* Bottom Footer Links */}
        <Box
          display='flex'
          justifyContent='space-between'
          alignItems='center'
        >
          <Link
            href={ENABLERO_URL}
            target='_blank'
            rel='noopener noreferrer'
            underline='none'
            color='secondary.main'
          >
            <Typography sx={{ '&:hover': { color: 'primary.main' } }}>
              {poweredby}{' '}
              <Box
                component='span'
                fontWeight='bold'
                color='primary.main'
              >
                {enablero}
              </Box>{' '}
              {privatelTd}
            </Typography>
          </Link>
          <Link
            href={sitemapUrl}
            target='_blank'
            rel='noopener noreferrer'
            underline='none'
            color='secondary.main'
          >
            <Typography sx={{ '&:hover': { color: 'primary.main' } }}>
              {sitemap}
            </Typography>
          </Link>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
