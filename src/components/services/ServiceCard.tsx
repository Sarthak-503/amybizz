'use client';
import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Divider,
  Button,
  Card,
  CardContent,
} from '@mui/material';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { LINK_HREF, Services as ServicesType } from '@/types';
import { useCategoryProductContext } from '@/hooks/useStaticContext';
import useTranslation from '@/hooks/useTranslation';
import Image from 'next/image';

const ServicesCard = () => {
  const t = useTranslations('services');
  const router = useRouter();
  const locale = useLocale();
  const { services } = useCategoryProductContext();
  const handleNavigate = (service: ServicesType) => {
    router.push(`/${locale}${LINK_HREF.SERVICES}/${service.id}`);
  };

  const { productHeading, description } = useTranslation({
    keys: ['productHeading', 'description'],
    module: 'product',
  });

  return (
    <Box
      sx={{
        textAlign: 'center',
        px: 1,
        my: { md: 12.5, xs: 4 },
      }}
    >
      <Typography
        variant='h3'
        textAlign={'center'}
        color='secondary.main'
      >
        {productHeading}
      </Typography>
      <Typography
        variant='h4'
        sx={{
          textAlign: 'center',
          mt: 1,
          mb: { xs: 3, md: 4 },
          minWidth: '100%',
          color: 'text.main',
          lineHeight: 1.6,
        }}
      >
        {description}
      </Typography>

      <Box my={6}>
        <Grid
          container
          justifyContent='start'
          spacing={6}
          px={{ md: 6.25, xs: 1 }}
        >
          {services.map((service, index) => (
            <Grid
              key={index}
              size={{ xs: 12, sm: 6, md: 4 }}
            >
              <Card
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  minHeight: '25rem',
                  cursor: 'pointer',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 6,
                    borderColor: 'primary.main',
                  },
                }}
                onClick={() => handleNavigate(service)}
              >
                <Image
                  src={service.image}
                  alt={service.heading}
                  width={302}
                  height={250}
                  style={{ width: '100%', height: 250 }}
                />

                {/* White bottom part for text */}
                <CardContent
                  sx={{
                    textAlign: 'start',
                    overflow: 'hidden',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <Typography
                    variant='h4'
                    sx={{
                      fontWeight: '500',
                      textAlign: 'left',
                      color: 'common.black',
                      mb: 0.5,
                    }}
                  >
                    {t(`${service.heading}`)}
                  </Typography>
                  <Typography
                    variant='h6'
                    sx={{
                      color: 'text.main',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      flexGrow: 1,
                    }}
                  >
                    {t(`${service.subHeading}`)}
                  </Typography>
                  <Divider
                    sx={{
                      my: 2,
                      maxWidth: '90%',
                    }}
                  />
                  <Button
                    sx={{
                      color: 'grey',
                    }}
                  >
                    Read More
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default ServicesCard;
