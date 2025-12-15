'use client';
import React from 'react';
import PageHeader from '@/components/common/PageHeader';
import ServicesCard from '@/components/services/ServiceCard';
import useTranslation from '@/hooks/useTranslation';
import ServiceFocusSection from '@/components/services/ServiceFocusSection';
import { Box } from '@mui/material';

const Services = () => {
  const {
    servicesHeading1,
    servicesSubHeading1,
    servicesHeading2,
    servicesSubHeading2,
    servicesHeading3,
    servicesSubHeading3,
    servicesHeading4,
    servicesSubHeading4,
  } = useTranslation({
    keys: [
      'servicesHeading1',
      'servicesSubHeading1',
      'servicesHeading2',
      'servicesSubHeading2',
      'servicesHeading3',
      'servicesSubHeading3',
      'servicesHeading4',
      'servicesSubHeading4',
    ],
    module: 'servicesHeader',
  });

  const services = [
    {
      heading: servicesHeading1,
      subHeading: servicesSubHeading1,
    },
    {
      heading: servicesHeading2,
      subHeading: servicesSubHeading2,
    },
    {
      heading: servicesHeading3,
      subHeading: servicesSubHeading3,
    },
    {
      heading: servicesHeading4,
      subHeading: servicesSubHeading4,
    },
  ];

  return (
    <Box overflow='hidden'>
      <PageHeader items={services} />
      <ServicesCard />
      <ServiceFocusSection />
    </Box>
  );
};

export default Services;
