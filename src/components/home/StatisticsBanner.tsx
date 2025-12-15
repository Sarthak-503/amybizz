'use client';
import { Box, Grid, Typography } from '@mui/material';
import { companyStats } from '@/services/stats';
import CountUp from 'react-countup';
import { useEffect, useRef, useState } from 'react';

const StatisticsBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Disconnect observer after first trigger
          observer.disconnect();
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1,
      }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, []);

  return (
    <Box
      ref={statsRef}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 3,
        px: { xs: 0.5, md: 6 },
        py: { xs: 4, md: 6 },
        mx: { xs: 2, md: 7.5 },
        my: { md: 12.5, xs: 4 },
        maxHeight: { xs: 290, md: 278 },
      }}
    >
      {/* Background Image Container */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1,
          backgroundImage: 'url(/assets/png/StatisticsBanner.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Color Overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 2,
          bgcolor: 'primary.main',
          opacity: 0.9, // Adjust this value to control the overlay opacity
        }}
      />

      {/* Content */}
      <Grid
        container
        spacing={{ xs: 2, sm: 4, md: 6 }}
        justifyContent='space-between'
        alignItems='center'
        sx={{
          position: 'relative',
          height: { md: '100%' },
          textAlign: 'center',
          zIndex: 3, // Ensure content is above both background and overlay
        }}
      >
        {companyStats.map((stat, index) => (
          <Grid
            size={{ xs: 6, sm: 4, md: 3 }}
            key={index}
          >
            <Box>
              <Typography
                sx={{
                  typography: { md: 'h1', xs: 'h4' },
                  color: 'common.white',
                  my: { xs: 3, md: 1.5 },
                }}
              >
                {typeof stat.value === 'number' ? (
                  isVisible ? (
                    <>
                      <CountUp
                        end={Number(stat.value)}
                        duration={2.5}
                        separator=','
                      />
                      {stat.attribute}
                    </>
                  ) : (
                    '0'
                  )
                ) : (
                  <>
                    {stat.value}
                    {stat.attribute}
                  </>
                )}
              </Typography>
              <Typography
                sx={{
                  typography: { xs: 'body2', md: 'h6' },
                  color: 'common.white',
                }}
              >
                {stat.label}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default StatisticsBanner;
