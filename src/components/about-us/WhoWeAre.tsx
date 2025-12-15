import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import useTranslations from '@/hooks/useTranslation';
import Image from 'next/image';
import whoWeAreImage from '/public/whoWeAre.webp';

const WhoWeAre = () => {
  const { paragraph4, paragraph5, whoWeAreTitle } = useTranslations({
    keys: ['paragraph4', 'paragraph5', 'whoWeAreTitle'],
    module: 'companyOverview',
  });

  return (
    <Box
      sx={{
        p: { xs: 3, md: 6 },
      }}
    >
      <Grid
        container
        columnSpacing={{ md: 8, xs: 1 }}
        rowSpacing={2}
        alignItems={'center'}
      >
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            sx={{
              p: 3,
              mb: 3,
              height: '100%',

              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start',
            }}
          >
            {/* Title with colored line */}
            <Box
              sx={{
                mb: 2,
              }}
            >
              <Typography
                variant='h3'
                color='common.black'
                sx={{
                  position: 'relative',
                  display: 'inline-block',
                  pb: 1,
                }}
              >
                {whoWeAreTitle}
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    width: '60%',
                    left: 3,
                    height: '3px',
                    backgroundColor: 'primary.main',
                    borderRadius: '2px',
                  }}
                />
              </Typography>
            </Box>

            <Typography variant='h5'>{paragraph4}</Typography>
            <Typography variant='h5'>{paragraph5}</Typography>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            sx={{
              height: '100%',
              mr: { xs: 0, md: '4rem' },
              py: '1rem',
            }}
          >
            <Image
              src={whoWeAreImage}
              alt={whoWeAreTitle}
              style={{
                borderRadius: '1rem',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default WhoWeAre;
