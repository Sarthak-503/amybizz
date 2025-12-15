'use client';
import React from 'react';
import {
  Box,
  Divider,
  Typography,
  Stack,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import BarChartIcon from '@mui/icons-material/BarChart';
import PublicIcon from '@mui/icons-material/Public';
import useTranslation from '@/hooks/useTranslation';
import { motion, Variants } from 'framer-motion';

// Motion wrapper
const MotionStack = motion(Stack);

const leftVariants: Variants = {
  hidden: { x: -100, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const bottomVariants: Variants = {
  hidden: { y: 100, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const rightVariants: Variants = {
  hidden: { x: 100, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const BusinessHighlights: React.FC = () => {
  const { businessPlanning, financialProjections, internationalBusiness } =
    useTranslation({
      keys: [
        'businessPlanning',
        'financialProjections',
        'internationalBusiness',
      ],
      module: 'businessHighlights',
    });

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const items = [
    {
      icon: (
        <BusinessCenterIcon
          sx={{ mr: 2, fontSize: 40, color: 'common.black' }}
        />
      ),
      text: businessPlanning,
      variants: leftVariants,
    },
    {
      icon: (
        <BarChartIcon sx={{ mr: 2, fontSize: 40, color: 'common.black' }} />
      ),
      text: financialProjections,
      variants: bottomVariants,
    },
    {
      icon: <PublicIcon sx={{ mr: 2, fontSize: 40, color: 'common.black' }} />,
      text: internationalBusiness,
      variants: rightVariants,
    },
  ];

  return (
    <Box
      sx={{
        px: { xs: 0.5, md: 6 },
        py: { xs: 4, md: 2 },
        my: { md: 12.5, xs: 4 },
        backgroundImage: 'url(/assets/png/StatisticsBanner.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        background: 'linear-gradient(90deg, #FDC830, #EFD318)',
        borderRadius: 1,
      }}
    >
      <Stack
        direction={isMobile ? 'column' : 'row'}
        divider={
          <Divider
            orientation={isMobile ? 'horizontal' : 'vertical'}
            flexItem
          />
        }
        spacing={isMobile ? 2 : 4}
        alignItems='center'
        justifyContent='space-around'
      >
        {items.map((item, index) => (
          <MotionStack
            key={index}
            direction='row'
            alignItems='center'
            justifyContent='center'
            textAlign='center'
            flex={1}
            px={3}
            py={isMobile ? 2 : 4}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, amount: 0.3 }}
            variants={item.variants}
          >
            {item.icon}
            <Typography
              variant='h5'
              maxWidth={{ xs: '80%', md: '70%' }}
              fontWeight={600}
              textAlign={'left'}
              color='common.black'
            >
              {item.text}
            </Typography>
          </MotionStack>
        ))}
      </Stack>
    </Box>
  );
};

export default BusinessHighlights;
