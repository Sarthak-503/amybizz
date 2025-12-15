import React from 'react';
import { Typography, List, Box, ListItem, ListItemText } from '@mui/material';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { SecondSectionProps } from '@/types';

export const SecondSectionCard: React.FC<SecondSectionProps> = ({
  section,
  t,
}) => (
  <Box>
    <Typography
      variant='h3'
      fontSize='28px'
      color='secondary.main'
      gutterBottom
    >
      {t(section.heading)}
    </Typography>
    {section.subHeading && (
      <Typography
        variant='h5'
        fontWeight={'bold'}
        mb={2}
      >
        {t(section.subHeading)}
      </Typography>
    )}
    <List>
      {section.points.map((point, i) => (
        <ListItem
          key={i}
          sx={{ alignItems: 'flex-start' }}
        >
          <FiberManualRecordIcon
            color='primary'
            sx={{ fontSize: 20, mr: 2, mt: 0.8 }}
          />

          <ListItemText
            primary={
              <Typography
                variant='h5'
                fontWeight={t(point.pointsDescription) != '' ? 'bold' : '300'}
              >
                {t(point.pointsTitle)}
              </Typography>
            }
            secondary={
              <Typography
                lineHeight={1.5}
                variant='h5'
              >
                {t(point.pointsDescription)}
              </Typography>
            }
          />
        </ListItem>
      ))}
    </List>
    {section.note && (
      <Typography
        variant='h5'
        fontWeight='bold'
        mb={2}
      >
        {t(section.note)}
      </Typography>
    )}
  </Box>
);
