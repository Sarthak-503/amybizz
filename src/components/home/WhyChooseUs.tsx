'use client';
import React from 'react';
import { Box, Grid, Typography, Stack } from '@mui/material';
import Image from 'next/image';
import { motion } from 'framer-motion';
import GroupsIcon from '@mui/icons-material/Groups';
import BusinessIcon from '@mui/icons-material/Business';
import PaidIcon from '@mui/icons-material/Paid';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import SecurityIcon from '@mui/icons-material/Security';
import useTranslation from '@/hooks/useTranslation';

const WhyChooseUs = () => {
  const {
    whyChooseUsTitle,
    whyChooseUsHeading,
    point1,
    point2,
    point3,
    point4,
    point5,
  } = useTranslation({
    keys: [
      'whyChooseUsTitle',
      'whyChooseUsHeading',
      'point1',
      'point2',
      'point3',
      'point4',
      'point5',
    ],
    module: 'whyChooseUs',
  });

  const points = [
    {
      text: point1,
      icon: (
        <GroupsIcon
          fontSize='large'
          color='primary'
        />
      ),
    },
    {
      text: point2,
      icon: (
        <BusinessIcon
          fontSize='large'
          color='primary'
        />
      ),
    },
    {
      text: point3,
      icon: (
        <PaidIcon
          fontSize='large'
          color='primary'
        />
      ),
    },
    {
      text: point4,
      icon: (
        <SupportAgentIcon
          fontSize='large'
          color='primary'
        />
      ),
    },
    {
      text: point5,
      icon: (
        <SecurityIcon
          fontSize='large'
          color='primary'
        />
      ),
    },
  ];

  return (
    <Box
      sx={{
        maxWidth: '100vw',
        minHeight: '70vh',
        my: { xs: 3, md: 4.5 },
        px: { xs: 2, md: 6 },
      }}
    >
      <Grid
        container
        spacing={2}
        alignItems='center'
      >
        {/* LEFT SIDE */}
        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{ order: { xs: 2, md: 1 } }}
        >
          <Box
            display='flex'
            flexDirection='column'
          >
            <Typography
              variant='body1'
              sx={{ textAlign: 'left', color: 'primary.main' }}
            >
              {whyChooseUsTitle}
            </Typography>

            {/* Heading */}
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
                {whyChooseUsHeading}
              </Typography>
            </Box>

            {/* Points */}
            <Stack
              spacing={2}
              mt={2}
            >
              {points.map((point, index) => (
                <Box
                  key={index}
                  display='flex'
                  flexDirection='row'
                  alignItems='center'
                  gap={2}
                  component={motion.div}
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true, amount: 0.3 }}
                >
                  {point.icon}
                  <Typography
                    variant='h5'
                    sx={{ color: 'text.primary' }}
                  >
                    {point.text}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        </Grid>

        {/* RIGHT SIDE */}
        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{ order: { xs: 1, md: 2 } }}
        >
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
              my: { xs: 2, md: 3 },
              ml: { xs: '0px', md: '5rem' },
            }}
          >
            <Image
              src='/why-choose-us.webp'
              alt='Why Choose Us Image'
              width={550}
              height={400}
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

export default WhyChooseUs;
