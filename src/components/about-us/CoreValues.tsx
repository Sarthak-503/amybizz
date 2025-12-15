'use client';
import React from 'react';
import { Box, Typography, Grid, Paper } from '@mui/material';
import {
  Psychology,
  Lightbulb,
  Cloud,
  Gavel,
  Handshake,
  AssignmentTurnedIn,
  Lock,
  PeopleAlt,
  MonetizationOn,
} from '@mui/icons-material';
import useTranslations from '@/hooks/useTranslation';

const CoreValues: React.FC = () => {
  const {
    coreValueTitle,
    empathyTitle,
    empathyDescription,
    innovationTitle,
    innovationDescription,
    technologyTitle,
    technologyDescription,
    complianceTitle,
    complianceDescription,
    partnershipTitle,
    partnershipDescription,
    professionalServiceTitle,
    professionalServiceDescription,
    securityTitle,
    securityDescription,
    clientCentricityTitle,
    clientCentricityDescription,
    valueTitle,
    valueDescription,
  } = useTranslations({
    keys: [
      'coreValueTitle',
      'empathyTitle',
      'empathyDescription',
      'innovationTitle',
      'innovationDescription',
      'technologyTitle',
      'technologyDescription',
      'complianceTitle',
      'complianceDescription',
      'partnershipTitle',
      'partnershipDescription',
      'professionalServiceTitle',
      'professionalServiceDescription',
      'securityTitle',
      'securityDescription',
      'clientCentricityTitle',
      'clientCentricityDescription',
      'valueTitle',
      'valueDescription',
    ],
    module: 'coreValue',
  });

  const values = [
    {
      title: empathyTitle,
      description: empathyDescription,
      icon: <Psychology sx={{ fontSize: 80 }} />,
    },
    {
      title: innovationTitle,
      description: innovationDescription,
      icon: <Lightbulb sx={{ fontSize: 80 }} />,
    },
    {
      title: technologyTitle,
      description: technologyDescription,
      icon: <Cloud sx={{ fontSize: 80 }} />,
    },
    {
      title: complianceTitle,
      description: complianceDescription,
      icon: <Gavel sx={{ fontSize: 80 }} />,
    },
    {
      title: partnershipTitle,
      description: partnershipDescription,
      icon: <Handshake sx={{ fontSize: 80 }} />,
    },
    {
      title: professionalServiceTitle,
      description: professionalServiceDescription,
      icon: <AssignmentTurnedIn sx={{ fontSize: 80 }} />,
    },
    {
      title: securityTitle,
      description: securityDescription,
      icon: <Lock sx={{ fontSize: 80 }} />,
    },
    {
      title: clientCentricityTitle,
      description: clientCentricityDescription,
      icon: <PeopleAlt sx={{ fontSize: 80 }} />,
    },
    {
      title: valueTitle,
      description: valueDescription,
      icon: <MonetizationOn sx={{ fontSize: 80 }} />,
    },
  ];

  return (
    <Box
      mx={{ xs: 2, md: 1 }}
      mt={6}
      mb={12.5}
    >
      <Typography
        variant='h3'
        sx={{
          mb: 6,
          textAlign: 'center',
          color: 'common.black',
        }}
      >
        {coreValueTitle}
      </Typography>

      <Box my={2}>
        <Grid
          container
          rowSpacing={4}
          columnSpacing={3}
          px={{ md: 6.25, xs: 1 }}
        >
          {values.map((value, index) => (
            <Grid
              key={index}
              size={{ xs: 12, sm: 3, md: 4 }}
            >
              <Paper
                elevation={3}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 3,
                  border: '1.5px solid #e0e0e0',
                  height: '100%',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition:
                    'transform 0.2s, box-shadow 0.2s, background-color 0.2s',
                  p: 3,
                  textAlign: 'center',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    backgroundColor: 'primary.main',
                    boxShadow: 6,
                    '& .MuiSvgIcon-root': {
                      color: 'common.white',
                    },
                    '& .value-title, & .value-description': {
                      color: 'common.white',
                    },
                  },
                }}
              >
                <Box sx={{ color: 'primary.main', mb: 2 }}>{value.icon}</Box>
                <Typography
                  className='value-title'
                  sx={{
                    mb: 1,
                    fontSize: '32px',
                    lineHeight: '40px',
                    fontWeight: 600,
                    color: 'common.black',
                  }}
                >
                  {value.title}
                </Typography>
                <Typography
                  className='value-description'
                  variant='h5'
                  sx={{
                    color: 'text.main',
                  }}
                >
                  {value.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default CoreValues;
