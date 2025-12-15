// components/ListOfObject.tsx
'use client';
import React from 'react';
import { Box, Typography, List, ListItem, ListItemText } from '@mui/material';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { motion, Variants } from 'framer-motion';

const pointVariants: Variants = {
  hidden: { x: -20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};
interface ListOfPointsProps {
  items: Array<{
    title: string;
    description: string;
  }>;
  heading: string;
  t: (key: string) => string; // Translation function
}

const ListOfPoints: React.FC<ListOfPointsProps> = ({ items, heading, t }) => {
  const MotionListItem = motion(ListItem);
  const MotionTypography = motion(Typography);

  return (
    <Box
      px={{ xs: 2, md: 4 }}
      py={4}
    >
      <MotionTypography
        variants={itemVariants}
        variant='h3'
        color='secondary.light'
        gutterBottom
      >
        {heading}
      </MotionTypography>
      {/* Section Points */}
      <List sx={{ listStyle: 'none', pl: 0 }}>
        {items.map((point, index) => (
          <MotionListItem
            key={point.title}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true }}
            variants={pointVariants}
            custom={index}
            alignItems='flex-start'
            sx={{ pl: 0, display: 'flex', alignItems: 'flex-start' }}
          >
            <FiberManualRecordIcon
              sx={{
                fontSize: 'small',
                color: 'primary.main',
                mr: 1.5,
                mt: 1.5,
              }}
            />
            <ListItemText
              primary={
                <Typography
                  variant='subtitle1'
                  color='secondary.light'
                  fontWeight='bold'
                >
                  {t(point.title)}
                </Typography>
              }
              secondary={
                <Typography variant='body1'>{t(point.description)}</Typography>
              }
            />
          </MotionListItem>
        ))}
      </List>
    </Box>
  );
};

export default ListOfPoints;
