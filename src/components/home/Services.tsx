'use client';
import React from 'react';
import { Box, Typography, Card, CardContent, Button } from '@mui/material';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { LINK_HREF, Services as ServicesType, ArrowProps } from '@/types';
import { useCategoryProductContext } from '@/hooks/useStaticContext';
import useTranslation from '@/hooks/useTranslation';
import Image from 'next/image';
import Carousel from 'react-multi-carousel';
import { ArrowBack, ArrowForward } from '@mui/icons-material';
import 'react-multi-carousel/lib/styles.css';

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
};

const CustomLeftArrow: React.FC<ArrowProps> = ({ onClick }) => (
  <Box
    sx={{
      position: 'absolute',
      left: '25px',
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 1,
      backgroundColor: 'rgba(31, 30, 30, 0.74)',
      borderRadius: '50%',
      width: 40,
      height: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0px 0px 8px rgba(0,0,0,0.3)',
    }}
  >
    <Button
      onClick={onClick}
      sx={{
        minWidth: 'auto',
        padding: 1,
        borderRadius: '50%',
        backgroundColor: 'transparent',
        color: 'primary.main',
      }}
    >
      <ArrowBack />
    </Button>
  </Box>
);

const CustomRightArrow: React.FC<ArrowProps> = ({ onClick }) => (
  <Box
    sx={{
      position: 'absolute',
      right: '25px',
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 1,
      backgroundColor: 'rgba(31, 30, 30, 0.74)',
      borderRadius: '50%',
      width: 40,
      height: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0px 0px 8px rgba(0,0,0,0.3)',
    }}
  >
    <Button
      onClick={onClick}
      sx={{
        minWidth: 'auto',
        padding: 1,
        borderRadius: '50%',
        backgroundColor: 'transparent',
        color: 'primary.main',
      }}
    >
      <ArrowForward />
    </Button>
  </Box>
);

const Services = () => {
  const t = useTranslations('services');
  const router = useRouter();
  const locale = useLocale();
  const { services } = useCategoryProductContext();

  const { productHeading, description, button } = useTranslation({
    keys: ['productHeading', 'description', 'button'],
    module: 'product',
  });

  const handleViewMore = () => {
    router.push(`${locale}${LINK_HREF.SERVICES}`);
  };

  const handleNavigate = (service: ServicesType) => {
    router.push(`/${locale}${LINK_HREF.SERVICES}/${service.id}`);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        px: { xs: 1, md: 6 },
        py: { xs: 4, md: 0 },
      }}
    >
      {/* Heading */}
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
          my: { xs: 3, md: 1 },
          maxWidth: '100%',
          color: 'text.main',
          typography: { xs: 'h6', md: 'h5' },
          lineHeight: 1.6,
        }}
      >
        {description}
      </Typography>
      <Box my={{ xs: 2, md: 3 }}>
        {/* Carousel for services */}
        <Carousel
          responsive={responsive}
          infinite
          customLeftArrow={<CustomLeftArrow />}
          customRightArrow={<CustomRightArrow />}
        >
          {services.map((service) => (
            <Box
              key={service.id}
              px={{ xs: 1.5, md: 3 }}
              py={2}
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
                <Box
                  sx={{
                    position: 'relative',
                    width: '100%',
                    height: '200px',
                    overflow: 'hidden',
                    '&:hover img': {
                      transform: 'scale(1.05)',
                    },
                  }}
                >
                  <Image
                    src={service.image}
                    alt={t(`${service.heading}`) || service.heading}
                    fill
                    style={{
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease-in-out',
                    }}
                  />
                </Box>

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
                </CardContent>
              </Card>
            </Box>
          ))}
        </Carousel>
      </Box>
      <Button
        variant='contained'
        size='large'
        onClick={() => handleViewMore()}
        sx={{ my: 3.2, borderRadius: 4, mx: 'auto' }}
      >
        {button}
      </Button>
    </Box>
  );
};

export default Services;
