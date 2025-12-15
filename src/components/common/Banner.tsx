'use client';
import { Grid, Button, Typography, Box } from '@mui/material';
import React from 'react';
import useTranslation from '@/hooks/useTranslation';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { LINK_HREF } from '@/types';

const Banner: React.FC = () => {
  const router = useRouter();
  const locale = useLocale();
  const { heading, subHeading, button } = useTranslation({
    keys: ['heading', 'subHeading', 'button'],
    module: 'banner',
  });

  return (
    <Box
      sx={{
        py: 4,
        px: { xs: 2, md: 4 },
        mx: { xs: 2, md: 4 },
        my: { md: 12.5, xs: 4 },
        borderRadius: 2,
        background: 'linear-gradient(135deg, #FDC830, #EFD318)',
        boxShadow: 3,
      }}
    >
      <Grid
        container
        spacing={2}
      >
        {/* Left side: Texts */}
        <Grid size={{ xs: 12, md: 10 }}>
          <Typography
            variant='h4'
            component='h2'
            color='common.white'
            fontWeight='bold'
            gutterBottom
          >
            {heading}
          </Typography>
          <Typography
            variant='h3'
            color='common.white'
            sx={{ opacity: 0.9 }}
          >
            {subHeading}
          </Typography>
        </Grid>

        {/* Right side: Button */}
        <Grid
          size={{ xs: 12, md: 2 }}
          sx={{
            my: 'auto',
          }}
          // sx={{
          // display: 'flex',
          // justifyContent: { xs: 'flex-start', md: '' },
          // }}
        >
          <Button
            variant='contained'
            color='primary'
            size='large'
            onClick={() => router.push(`/${locale}${LINK_HREF.CONTACT_US}`)}
            sx={{
              backgroundColor: 'common.white',
              color: 'secondary.main',
              borderRadius: 50,
              px: 4,
              py: 'auto',

              fontWeight: 'bold',
              '&:hover': {
                backgroundColor: 'grey.100',
                transform: 'translateY(-2px)',
                boxShadow: 4,
              },
            }}
          >
            {button}
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Banner;
