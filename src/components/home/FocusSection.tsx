'use client';
import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import useTranslation from '@/hooks/useTranslation';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { LINK_HREF } from '@/types';
import { motion, Variants } from 'framer-motion';

const MotionBox = motion(Box);

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

const FocusSection = () => {
  const router = useRouter();
  const locale = useLocale();
  const { whyUs, heading1, subheading1, heading2, subheading2, haveQuestions } =
    useTranslation({
      keys: [
        'whyUs',
        'heading1',
        'subheading1',
        'heading2',
        'subheading2',
        'haveQuestions',
      ],
      module: 'focusSection',
    });

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        px: { xs: 2, md: 6 },
        py: { xs: 4, md: 10 },
        my: { md: 12.5, xs: 4 },
        color: 'common.white',
        overflow: 'hidden',
      }}
    >
      {/* Background with zoom animation */}
      <MotionBox
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: 'easeOut' }}
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: 'url(/assets/focus-section.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          bgcolor: 'rgba(0,0,0,0.5)',
          zIndex: 1,
        }}
      />

      {/* Text Content with staggered animation */}
      <MotionBox
        sx={{ position: 'relative', zIndex: 2, maxWidth: '900px' }}
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <motion.div variants={itemVariants}>
          <Typography
            variant='h2'
            color='primary.main'
            sx={{ my: 2, lineHeight: '3rem' }}
          >
            {whyUs}
          </Typography>
          <Typography
            variant='h3'
            color='common.white'
            sx={{ lineHeight: '3rem' }}
          >
            {heading1}
          </Typography>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Typography
            variant='h6'
            sx={{ maxWidth: 800, mb: 3, color: 'common.white' }}
          >
            {subheading1}
          </Typography>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Typography
            variant='h4'
            sx={{ fontWeight: 600, mb: 0, color: 'common.white' }}
          >
            {heading2}
          </Typography>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Typography
            variant='h6'
            sx={{ maxWidth: 800, color: 'common.white' }}
          >
            {subheading2}
          </Typography>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Button
            sx={{
              backgroundColor: 'common.white',
              color: 'common.black',
              my: { xs: 3, md: 6 },
              borderRadius: 4,
            }}
            onClick={() => router.push(`/${locale}${LINK_HREF.SERVICES}`)}
          >
            {haveQuestions}
          </Button>
        </motion.div>
      </MotionBox>
    </Box>
  );
};

export default FocusSection;
