'use client';

import React from 'react';
import { Container, Typography, Box, List, ListItem } from '@mui/material';
import useTranslations from '@/hooks/useTranslation';

const PrivacyPolicy = () => {
  const t = useTranslations({
    keys: [
      'heading',
      'lastUpdated',
      'whoWeAreTitle',
      'whoWeAreDescription',
      'personalDataTitle',
      'commentsTitle',
      'commentsDescription',
      'mediaTitle',
      'mediaDescription',
      'contactFormsTitle',
      'contactFormsDescription',
      'financialDocsTitle',
      'financialDocsDescription',
      'cookiesTitle',
      'cookiesItem1',
      'cookiesItem2',
      'cookiesItem3',
      'embeddedTitle',
      'embeddedDescription',
      'analyticsTitle',
      'analyticsDescription',
      'sharingDataTitle',
      'sharingDataDescription',
      'dataRetentionTitle',
      'dataRetentionItem1',
      'dataRetentionItem2',
      'dataRetentionItem3',
      'userRightsTitle',
      'userRightsDescription',
      'confidentialityTitle',
      'confidentialityDescription',
      'complianceTitle',
      'complianceDescription',
      'dataTransferTitle',
      'dataTransferDescription',
      'breachTitle',
      'breachDescription',
      'thirdPartyTitle',
      'thirdPartyDescription',
      'automationTitle',
      'automationDescription',
    ],
    module: 'privacyPolicy',
  });

  return (
    <Container
      sx={{ py: 4 }}
      maxWidth='lg'
    >
      {/* Header */}
      <Box mb={4}>
        <Typography
          variant='h3'
          fontWeight={600}
        >
          {t.heading}
        </Typography>
        <Typography
          variant='subtitle2'
          color='text.secondary'
          fontWeight={600}
        >
          {t.lastUpdated} {new Date().toLocaleDateString()}
        </Typography>
      </Box>

      {/* Who We Are */}
      <Box mb={4}>
        <Typography
          variant='h5'
          fontWeight={600}
        >
          {t.whoWeAreTitle}
        </Typography>
        <Typography>{t.whoWeAreDescription}</Typography>
      </Box>

      {/* Personal Data */}
      <Box mb={4}>
        <Typography
          variant='h5'
          fontWeight={600}
        >
          {t.personalDataTitle}
        </Typography>

        <Box mb={2}>
          <Typography
            variant='h6'
            fontWeight={600}
          >
            {t.commentsTitle}
          </Typography>
          <Typography>{t.commentsDescription}</Typography>
        </Box>

        <Box mb={2}>
          <Typography
            variant='h6'
            fontWeight={600}
          >
            {t.mediaTitle}
          </Typography>
          <Typography>{t.mediaDescription}</Typography>
        </Box>

        <Box mb={2}>
          <Typography
            variant='h6'
            fontWeight={600}
          >
            {t.contactFormsTitle}
          </Typography>
          <Typography>{t.contactFormsDescription}</Typography>
        </Box>

        <Box mb={2}>
          <Typography
            variant='h6'
            fontWeight={600}
          >
            {t.financialDocsTitle}
          </Typography>
          <Typography>{t.financialDocsDescription}</Typography>
        </Box>

        <Box mb={2}>
          <Typography
            variant='h6'
            fontWeight={600}
          >
            {t.cookiesTitle}
          </Typography>
          <List>
            {[t.cookiesItem1, t.cookiesItem2, t.cookiesItem3].map(
              (item, idx) => (
                <ListItem
                  key={idx}
                  sx={{ display: 'list-item' }}
                >
                  <Typography>{item}</Typography>
                </ListItem>
              )
            )}
          </List>
        </Box>

        <Box mb={2}>
          <Typography
            variant='h6'
            fontWeight={600}
          >
            {t.embeddedTitle}
          </Typography>
          <Typography>{t.embeddedDescription}</Typography>
        </Box>

        <Box mb={2}>
          <Typography
            variant='h6'
            fontWeight={600}
          >
            {t.analyticsTitle}
          </Typography>
          <Typography>{t.analyticsDescription}</Typography>
        </Box>
      </Box>

      {/* Sharing Data */}
      <Box mb={4}>
        <Typography
          variant='h5'
          fontWeight={600}
        >
          {t.sharingDataTitle}
        </Typography>
        <Typography>{t.sharingDataDescription}</Typography>
      </Box>

      {/* Data Retention */}
      <Box mb={4}>
        <Typography
          variant='h5'
          fontWeight={600}
        >
          {t.dataRetentionTitle}
        </Typography>
        <List>
          {[
            t.dataRetentionItem1,
            t.dataRetentionItem2,
            t.dataRetentionItem3,
          ].map((item, idx) => (
            <ListItem
              key={idx}
              sx={{ display: 'list-item' }}
            >
              <Typography>{item}</Typography>
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Other Sections */}
      <Box mb={4}>
        <Typography
          variant='h5'
          fontWeight={600}
        >
          {t.userRightsTitle}
        </Typography>
        <Typography>{t.userRightsDescription}</Typography>
      </Box>

      <Box mb={4}>
        <Typography
          variant='h5'
          fontWeight={600}
        >
          {t.confidentialityTitle}
        </Typography>
        <Typography>{t.confidentialityDescription}</Typography>
      </Box>

      <Box mb={4}>
        <Typography
          variant='h5'
          fontWeight={600}
        >
          {t.complianceTitle}
        </Typography>
        <Typography>{t.complianceDescription}</Typography>
      </Box>

      <Box mb={4}>
        <Typography
          variant='h5'
          fontWeight={600}
        >
          {t.dataTransferTitle}
        </Typography>
        <Typography>{t.dataTransferDescription}</Typography>
      </Box>

      <Box mb={4}>
        <Typography
          variant='h5'
          fontWeight={600}
        >
          {t.breachTitle}
        </Typography>
        <Typography>{t.breachDescription}</Typography>
      </Box>

      <Box mb={4}>
        <Typography
          variant='h5'
          fontWeight={600}
        >
          {t.thirdPartyTitle}
        </Typography>
        <Typography>{t.thirdPartyDescription}</Typography>
      </Box>

      <Box mb={4}>
        <Typography
          variant='h5'
          fontWeight={600}
        >
          {t.automationTitle}
        </Typography>
        <Typography>{t.automationDescription}</Typography>
      </Box>
    </Container>
  );
};

export default PrivacyPolicy;
