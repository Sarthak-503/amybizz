'use client';
import React from 'react';
import { Box, Divider, Grid, Typography } from '@mui/material';
import Image from 'next/image';
import { motion } from 'framer-motion';
import useTranslation from '@/hooks/useTranslation';
import StarIcon from '@mui/icons-material/Star';
import whatWeDoImage from '/public/what-we-do.webp';

const WhatWeDo = () => {
  const {
    whatWeDoTitle,
    whatWeDoHeading,
    whatWeDoSubHeading,
    whatWeDoDescription,
    whatWeDoSectionHeading,
    whatWeDoSectionDescription,
  } = useTranslation({
    keys: [
      'whatWeDoTitle',
      'whatWeDoHeading',
      'whatWeDoSubHeading',
      'whatWeDoDescription',
      'whatWeDoSectionHeading',
      'whatWeDoSectionDescription',
    ],
    module: 'whatWeDo',
  });

  return (
    <Box
      sx={{
        maxWidth: '100vw',
        minHeight: '60vh',
        px: { xs: 2, md: 6 },
        mt: { md: 12.5, xs: 4 },
        mb: { md: 10, xs: 4 },
      }}
    >
      <Grid
        container
        spacing={2}
        alignItems='center'
      >
        {/* LEFT SIDE - TEXT */}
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
              {whatWeDoTitle}
            </Typography>

            {/* Title from left */}
            <Box
              component={motion.div}
              initial={{ x: -100, opacity: 0 }}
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
                {whatWeDoHeading}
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
                {whatWeDoSubHeading}
              </Typography>
            </Box>

            {/* Description + Section */}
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
                {whatWeDoDescription}
              </Typography>
              <Divider
                sx={{
                  my: 1.5,
                  height: '3px',
                  maxWidth: { xs: '90%', md: '80%' },
                }}
              />
              <StarIcon sx={{ fontSize: 50, color: 'primary.main' }} />
              <Typography
                variant='h4'
                sx={{
                  fontWeight: '500',
                  textAlign: 'left',
                  color: 'common.black',
                  mb: 0.5,
                }}
              >
                {whatWeDoSectionHeading}
              </Typography>
              <Typography
                variant='h5'
                sx={{
                  textAlign: 'left',
                  color: 'text',
                  maxWidth: { xs: '100%', md: '90%' },
                }}
              >
                {whatWeDoSectionDescription}
              </Typography>
            </Box>
          </Box>
        </Grid>

        {/* RIGHT SIDE - IMAGE */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            component={motion.div}
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.3 }}
            sx={{ width: '100%', maxWidth: 550, marginLeft: 'auto' }}
          >
            <Image
              src={whatWeDoImage}
              alt={whatWeDoTitle}
              width={550}
              style={{
                borderRadius: '16px',
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default WhatWeDo;
