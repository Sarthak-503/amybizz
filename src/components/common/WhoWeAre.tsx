'use client';
import React, { useEffect, useRef, useState } from 'react';
import { Box, Divider, Grid, Typography } from '@mui/material';
import Image from 'next/image';
import { motion } from 'framer-motion';
import useTranslation from '@/hooks/useTranslation';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import whoWeAreImage from '/public/whoWeAre.webp';
import { companyStats } from '@/services/stats';
import CountUp from 'react-countup';

const WhoWeAre = () => {
  const {
    whoWeAreHeading,
    subHeadingOne,
    subHeadingTwo,
    descriptionOne,
    sectionHeading,
    descriptionTwo,
  } = useTranslation({
    keys: [
      'whoWeAreHeading',
      'subHeadingOne',
      'subHeadingTwo',
      'descriptionOne',
      'sectionHeading',
      'descriptionTwo',
    ],
    module: 'whoWeAre',
  });

  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // run only once
        }
      },
      { threshold: 0.2 }
    );

    if (statsRef.current) observer.observe(statsRef.current);

    return () => {
      if (statsRef.current) observer.unobserve(statsRef.current);
    };
  }, []);

  return (
    <Box
      sx={{
        maxWidth: '100vw',
        minHeight: '60vh',
        px: { xs: 2, md: 6 },
        my: { md: 12.5, xs: 4 },
      }}
    >
      <Grid
        container
        spacing={2}
        alignItems='center'
      >
        {/* LEFT SIDE - IMAGE + STATS */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Image */}
            <Box
              component={motion.div}
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              viewport={{ once: true, amount: 0.3 }}
              sx={{ width: '100%', maxWidth: 550 }}
            >
              <Image
                src={whoWeAreImage}
                alt={whoWeAreHeading}
                width={550}
                style={{
                  borderRadius: '16px 16px 0 0',
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                }}
              />
            </Box>

            {/* Stats Strip */}
            <Box
              ref={statsRef}
              sx={{
                borderRadius: '0 0 16px 16px',
                py: { xs: 2, md: 2.5 },
                px: { xs: 2, md: 4 },
                width: '100%',
                maxWidth: 550,
                background: 'linear-gradient(90deg, #FFD54F, #FFEB3B)',
              }}
            >
              <Grid
                container
                justifyContent='space-around'
                alignItems='center'
              >
                {companyStats.map((stat, index) => (
                  <React.Fragment key={index}>
                    <Grid
                      size={{ xs: 12, md: 3 }}
                      display='flex'
                      flexDirection='column'
                      alignItems='center'
                    >
                      <Typography
                        variant='h3'
                        sx={{ color: 'common.black' }}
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
                        variant='body2'
                        sx={{
                          color: 'common.black',
                          textAlign: 'center',
                        }}
                      >
                        {stat.label}
                      </Typography>
                    </Grid>

                    {index < companyStats.length - 1 && (
                      <Divider
                        orientation='vertical'
                        flexItem
                        sx={{
                          color: 'common.white',
                          borderColor: 'divider',
                          borderRightWidth: 2,
                          mx: { xs: 0, md: 2 },
                          display: { xs: 'none', md: 'block' },
                        }}
                      />
                    )}
                  </React.Fragment>
                ))}
              </Grid>
            </Box>
          </Box>
        </Grid>

        {/* RIGHT SIDE - TEXT */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            maxWidth={{ md: '100%', xs: '100%' }}
            display='flex'
            flexDirection='column'
          >
            <Typography
              variant='body2'
              sx={{
                textAlign: 'left',
                color: 'primary.main',
              }}
            >
              {whoWeAreHeading}
            </Typography>

            {/* Title from left */}
            <Box
              component={motion.div}
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <Typography
                variant='h3'
                sx={{
                  mb: 1,
                  textAlign: 'left',
                  color: 'common.black',
                }}
              >
                {subHeadingOne}
              </Typography>

              <Typography
                variant='h4'
                sx={{
                  fontWeight: '500',
                  textAlign: 'left',
                  color: 'common.black',
                  mb: 0.5,
                }}
              >
                {subHeadingTwo}
              </Typography>
            </Box>

            {/* Description + Button from bottom */}
            <Box
              component={motion.div}
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <Typography
                variant='h5'
                sx={{
                  textAlign: 'left',
                  color: 'text',
                  maxWidth: { xs: '100%', md: '90%' },
                }}
              >
                {descriptionOne}
              </Typography>
              <Divider
                sx={{
                  my: 2,
                  height: '3px',
                  maxWidth: { xs: '90%', md: '80%' },
                }}
              />
              <WorkspacePremiumIcon
                sx={{ fontSize: 50, color: 'primary.main', mb: 0.5 }}
              />
              <Typography
                variant='h4'
                sx={{
                  fontWeight: '500',
                  textAlign: 'left',
                  color: 'common.black',
                  mb: 0.5,
                }}
              >
                {sectionHeading}
              </Typography>
              <Typography
                variant='h5'
                sx={{
                  textAlign: 'left',
                  color: 'text',
                  maxWidth: { xs: '100%', md: '90%' },
                }}
              >
                {descriptionTwo}
              </Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default WhoWeAre;
