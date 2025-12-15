// ProductDetail.tsx
'use client';
import React from 'react';
import { useParams } from 'next/navigation';
import { Box, Typography } from '@mui/material';
import { useCategoryProductContext } from '@/hooks/useStaticContext';
import ContactUs from '@/components/common/ContactUs';
import { useTranslations } from 'next-intl';
import { toCamelCase } from '@/utils';
import ServiceDetails from '@/components/service-details/ServiceDetails';
import { motion, Variants } from 'framer-motion';

const MotionBox = motion.create(Box);

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      when: 'beforeChildren',
    },
  },
};

const headingVariants: Variants = {
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const subHeadingVariants: Variants = {
  hidden: { x: 100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const ProductDetail = () => {
  const translationCategory = useTranslations('services');
  const params = useParams();
  const categoryId = params.id as string;
  const t = useTranslations(toCamelCase(categoryId));
  const { getServicesById } = useCategoryProductContext();
  const services = getServicesById(categoryId);

  const productHeadingKey = getServicesById(categoryId)?.heading;
  const productSubheadingKey = getServicesById(categoryId)?.subHeading;
  const productHeading = translationCategory(`${productHeadingKey}`);
  const productSubHeading = translationCategory(`${productSubheadingKey}`);

  return (
    <>
      <Box overflow='auto'>
        <MotionBox
          initial='hidden'
          animate='visible'
          variants={containerVariants}
          display='flex'
          flexDirection='column'
          justifyContent='center'
          alignItems='center'
          textAlign='center'
          minHeight='228px'
          sx={{
            background:
              'linear-gradient(to right, #FBF0D4 40%, #fff4adff 100%)',
          }}
          py={4}
          px={2}
        >
          <MotionBox variants={headingVariants}>
            <Typography
              variant='h3'
              color='primary.main'
              gutterBottom
            >
              {productHeading}
            </Typography>
          </MotionBox>

          <MotionBox variants={subHeadingVariants}>
            <Typography
              variant='h6'
              color='text.primary'
              maxWidth='800px'
            >
              {productSubHeading}
            </Typography>
          </MotionBox>
        </MotionBox>

        <Box my={{ md: 12.5, xs: 4 }}>
          <ServiceDetails
            t={t}
            services={services}
          />
        </Box>
        <ContactUs />
      </Box>
    </>
  );
};

export default ProductDetail;
