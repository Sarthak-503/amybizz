'use client';
import React from 'react';
import useTranslation from '@/hooks/useTranslation';
import CompanyOverview from '@/components/about-us/CompanyOverview';
import PageHeader from '@/components/common/PageHeader';
import CoreValues from '@/components/about-us/CoreValues';
import { Box } from '@mui/material';
import WhoWeAre from '@/components/common/WhoWeAre';
import WhatWeDo from '@/components/common/WhatWeDo';
import FocusSection from '@/components/about-us/AboutUsFocusSection';

const AboutUs = () => {
  const {
    heading1,
    subHeading1,
    heading2,
    subHeading2,
    heading3,
    subHeading3,
  } = useTranslation({
    keys: [
      'heading1',
      'subHeading1',
      'heading2',
      'subHeading2',
      'heading3',
      'subHeading3',
    ],
    module: 'aboutUs',
  });

  const pageHeader = [
    {
      heading: heading1,
      subHeading: subHeading1,
    },
    {
      heading: heading2,
      subHeading: subHeading2,
    },
    {
      heading: heading3,
      subHeading: subHeading3,
    },
  ];

  return (
    <>
      <Box overflow='auto'>
        <PageHeader items={pageHeader} />
        <CompanyOverview />
        <WhoWeAre />
        <WhatWeDo />
        <FocusSection />
        <CoreValues />
      </Box>
    </>
  );
};

export default AboutUs;
