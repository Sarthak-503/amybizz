import { Box, Typography, Stack } from '@mui/material';
import React from 'react';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { BulletPointListProps } from '@/types';

const ListWithTitle: React.FC<BulletPointListProps> = ({
  title = '',
  points = [],
}) => {
  return (
    <Box
      sx={{
        maxWidth: '100vw',
        minHeight: '90vh',
        px: { xs: 2, md: 6 },
        py: { xs: 1, md: 2 },
      }}
      display={'flex'}
      flexDirection={'column'}
      my={2}
      justifyContent={'left'}
    >
      <Typography
        variant='h3'
        color='secondary.light'
        fontWeight={'bold'}
        mb={2}
      >
        {title}
      </Typography>
      <Stack spacing={2}>
        {points.map((point, index) => (
          <Box
            key={index}
            display='flex'
            alignItems='flex-start'
          >
            <FiberManualRecordIcon
              sx={{
                color: 'primary.main',
                fontSize: 'medium',
                mr: 2,
                mt: 1,
                display: 'flex',
                flexDirection: 'column',
              }}
            />
            <Typography
              variant='h4'
              color='black.text'
              maxWidth={{ xs: '100%', md: '80%' }}
            >
              {point}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default ListWithTitle;
