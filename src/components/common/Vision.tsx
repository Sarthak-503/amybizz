'use client';
import React from 'react';
import { Box, Button, Grid, Typography } from '@mui/material';
import Image from 'next/image';
import { motion } from 'framer-motion';

const Vision = () => {
  return (
    <Box
      sx={{
        maxWidth: '100vw',
        minHeight: '90vh',
        px: { xs: 2, md: 6 },
        py: { xs: 1, md: 2 },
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
              variant='body1'
              sx={{
                textAlign: 'left',
                color: 'primary.main',
              }}
            >
              Vision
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
                variant='h2'
                sx={{
                  mb: 1,
                  fontSize: '40px',
                  textAlign: 'left',
                  color: 'common.black',
                }}
              >
                Our Vision for a Smarter Financial Future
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
                  py: { xs: 1, md: 3 },
                  maxWidth: { xs: '100%', md: '80%' },
                }}
              >
                To be the most trusted and innovative financial partner for
                businesses across the UAE and beyond.
              </Typography>

              <Button
                variant='contained'
                sx={{
                  my: { xs: 1, md: 2 },
                  maxWidth: '40%',
                }}
              >
                Learn More
              </Button>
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
            sx={{
              maxWidth: '100%',
              maxHeight: '100%',
              alignItems: 'center',
              my: { xs: 0, md: 3 },
              ml: { xs: '0px', md: '4rem' },
            }}
          >
            <Image
              src='/assets/png/Vision.webp'
              alt='Vision Image'
              width={550}
              height={480}
              style={{ borderRadius: '16px' }}
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Vision;
