import { Services } from '@/types';
import React from 'react';
import { Box, Typography, Container } from '@mui/material';

import {
  SectionOne,
  SectionTwo,
  SectionThree,
} from '@/components/service-details/FirstSectionComponents';
import { SecondSectionCard } from '@/components/service-details/SecondSectionComponents';

interface ServiceDetailsProps {
  t: (key: string) => string;
  services: Services | undefined;
}

const ServiceDetails: React.FC<ServiceDetailsProps> = ({ services, t }) => {
  if (!services?.description) {
    return (
      <Container maxWidth='lg'>
        <Typography
          variant='h6'
          color='textSecondary'
          align='center'
        >
          No service description available
        </Typography>
      </Container>
    );
  }
  const { firstSection, secondSection } = services.description;
  const firstSectionComponents = [SectionOne, SectionTwo, SectionThree];
  const secondSectionComponents = [
    SecondSectionCard,
    SecondSectionCard,
    SecondSectionCard,
    SecondSectionCard,
  ];

  return (
    <>
      <Box px={{ xs: 2, md: 10.5 }}>
        {firstSection.map((section, index) => {
          if (!section) return null;
          const Component = firstSectionComponents[index % 3];
          return (
            <Box
              my={{ md: 12.5, xs: 4 }}
              key={index}
            >
              <Component
                key={index}
                section={section}
                t={t}
              />
            </Box>
          );
        })}
      </Box>

      <Box
        px={{ xs: 2, md: 10.5 }}
        my={2}
      >
        {secondSection.map((section, index) => {
          const Component = secondSectionComponents[index % 4];
          return (
            <Box
              my={{ md: 12.5, xs: 4 }}
              key={index}
            >
              <Component
                section={section}
                t={t}
              />
            </Box>
          );
        })}
      </Box>
    </>
  );
};

export default ServiceDetails;
