'use client';
import React from 'react';
import ContactUs from '@/components/common/ContactUs';
import PageHeader from '@/components/common/PageHeader';
import useTranslations from '@/hooks/useTranslation';
import Banner from '@/components/common/Banner';

const Page = () => {
  const { heading, subHeading } = useTranslations({
    keys: ['heading', 'subHeading'],
    module: 'contactUs',
  });
  const contactUs = [
    {
      heading,
      subHeading,
    },
  ];

  return (
    <>
      <PageHeader items={contactUs} />
      <ContactUs />
      <Banner />
    </>
  );
};

export default Page;
