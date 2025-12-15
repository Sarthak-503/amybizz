import React from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { contactDetails } from '@/states';
import { ContactItemProps } from '@/types';
import useTranslations from '@/hooks/useTranslation';

const ContactItem: React.FC<ContactItemProps> = ({ icon: Icon, text }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', my: 4 }}>
      <IconButton
        color='primary'
        sx={{
          marginRight: '0.5rem',
          color: '#212121',
          p: 0,
        }}
      >
        <Icon />
      </IconButton>
      <Typography
        variant='h6'
        mx={2}
        color='#212121'
      >
        {text}
      </Typography>
    </Box>
  );
};

const ContactUsInfo: React.FC = () => {
  const { contactUsTitle } = useTranslations({
    keys: ['contactUsTitle'],
    module: 'contactUsInfo',
  });

  return (
    <Box
      sx={{
        backgroundColor: '#F9F9F9',
        borderRadius: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        px: { xs: 2, md: 4 },
        py: 1,
        minHeight: '100%',
      }}
    >
      <Typography
        variant='h3'
        sx={{
          color: 'secondary.light',
          my: 1,
        }}
      >
        {contactUsTitle}
      </Typography>

      <Box sx={{ mb: '1.5rem', color: 'common.black' }}>
        {contactDetails.map((detail, index) => (
          <ContactItem
            key={index}
            icon={detail.icon}
            text={detail.text}
          />
        ))}
      </Box>
    </Box>
  );
};

export default ContactUsInfo;
