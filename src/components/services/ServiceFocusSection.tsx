'use client';
import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import useTranslation from '@/hooks/useTranslation';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { LINK_HREF } from '@/types';

const ServiceFocusSection = () => {
  const router = useRouter();
  const locale = useLocale();
  const { heading1, subheading1, contactUsButton } = useTranslation({
    keys: ['heading1', 'subheading1', 'contactUsButton'],
    module: 'serviceFocusSection',
  });

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        px: { xs: 2, md: 6 },
        py: { xs: 4, md: 10 },
        mb: { md: 12.5, xs: 4 },
        color: 'common.white',
        backgroundImage: 'url(/assets/focus-section.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Overlay light blur */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          bgcolor: 'rgba(0,0,0,0.5)',
          zIndex: 1,
        }}
      />

      {/* Text Content */}
      <Box sx={{ position: 'relative', zIndex: 2 }}>
        <Typography
          variant='h3'
          color='common.white'
          sx={{ mb: 1.5, lineHeight: '3rem' }}
        >
          {heading1}
        </Typography>

        <Typography
          variant='h6'
          sx={{ maxWidth: 800, mb: 5, color: 'common.white' }}
        >
          {subheading1}
        </Typography>

        <Button
          sx={{
            backgroundColor: 'common.white',
            color: 'common.black',
            my: 2,
            borderRadius: 4,
          }}
          onClick={() => router.push(`/${locale}${LINK_HREF.CONTACT_US}`)}
        >
          {contactUsButton}
        </Button>
      </Box>
    </Box>
  );
};

export default ServiceFocusSection;
