import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import useTranslations from '@/hooks/useTranslation';
const CompanyOverview = () => {
  const { welcomeTitle, paragraph1, paragraph2, paragraph3 } = useTranslations({
    keys: ['welcomeTitle', 'paragraph1', 'paragraph2', 'paragraph3'],
    module: 'companyOverview',
  });

  return (
    <Box
      sx={{
        px: { xs: 3, md: 6 },
        my: { md: 12.5, xs: 4 },
      }}
    >
      {/* Main Heading */}
      <Typography
        variant='h3'
        gutterBottom
        sx={{
          color: 'common.black',
        }}
      >
        {welcomeTitle}
      </Typography>

      {/* Introduction Paragraphs */}
      <Grid
        container
        spacing={4}
      >
        <Box
          sx={{
            height: '100%',
          }}
        >
          <Typography
            variant='h5'
            sx={{
              my: 1,
            }}
          >
            {paragraph1}
          </Typography>

          <Typography
            variant='h5'
            sx={{
              my: 1,
            }}
          >
            {paragraph2}
          </Typography>
          <Typography variant='h5'>{paragraph3}</Typography>
        </Box>
      </Grid>
    </Box>
  );
};

export default CompanyOverview;
