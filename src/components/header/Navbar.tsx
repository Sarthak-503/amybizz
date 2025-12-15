import React from 'react';
import { AppBar, Toolbar, Typography, Box, IconButton } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import FacebookIcon from '@mui/icons-material/Facebook';
import CallIcon from '@mui/icons-material/Call';
import InstagramIcon from '@mui/icons-material/Instagram';
import { CONTACT_DETAILS } from '@/constants';
import { SOCIALMEDIA_LINK_HREF } from '@/types';

const Navbar: React.FC = () => {
  return (
    <AppBar
      position='sticky'
      sx={{
        color: 'common.black',
        boxShadow: 'none',
        background: 'linear-gradient(135deg, #EFD318, #FDDC00)',
        borderBottom: '1px solid #eee',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', maxHeight: 40 }}>
        {/* Left side */}
        <Box
          display='flex'
          alignItems='center'
          gap={3}
        >
          {/* WhatsApp */}

          <Box
            display='flex'
            alignItems='center'
            gap={1}
          >
            <CallIcon />
            <Typography
              variant='body1'
              component='a'
              href={`https://api.whatsapp.com/send/?phone=${CONTACT_DETAILS.WHATSAPP_NUMBER}&text&type=phone_number&app_absent=0`}
              target='_blank'
              rel='noopener noreferrer'
              sx={{ textDecoration: 'none', color: 'inherit' }}
            >
              {CONTACT_DETAILS.MOBILE_NUMBER}
            </Typography>
            <WhatsAppIcon color='success' />
          </Box>
        </Box>

        {/* Right side */}
        <Box
          display='flex'
          alignItems='center'
          gap={2}
        >
          <IconButton
            color='inherit'
            component='a'
            href={SOCIALMEDIA_LINK_HREF.FACEBOOK}
            target='_blank'
          >
            <FacebookIcon />
          </IconButton>
          <IconButton
            color='inherit'
            component='a'
            href={SOCIALMEDIA_LINK_HREF.INSTAGRAM}
            target='_blank'
          >
            <InstagramIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
