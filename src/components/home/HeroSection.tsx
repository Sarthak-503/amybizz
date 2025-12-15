'use client';
import React from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import useTranslations from '@/hooks/useTranslation';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { ContactFormValues, LINK_HREF } from '@/types';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import ContactUsForm from '@/form/contact-us';
import { SubmitHandler } from 'react-hook-form';
import { GOOGLE_EXCEL_URL } from '@/constants';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  const router = useRouter();
  const locale = useLocale();
  const { heading, subHeading1, subHeading2, button } = useTranslations({
    keys: ['heading', 'subHeading1', 'subHeading2', 'button'],
    module: 'hero',
  });

  const { submissionTitle, submissionDescription, backButton } =
    useTranslations({
      keys: ['submissionTitle', 'submissionDescription', 'backButton'],
      module: 'formSubmission',
    });
  const [openSuccessDialog, setOpenSuccessDialog] = React.useState(false);
  const handleSubmit: SubmitHandler<ContactFormValues> = async (data) => {
    try {
      const response = await fetch(`${GOOGLE_EXCEL_URL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(data),
      });

      const isJson = response.headers
        .get('content-type')
        ?.includes('application/json');
      const jsonResponse = isJson ? await response.json() : null;

      if (!response.ok) {
        throw new Error(
          jsonResponse?.message ||
            'Failed to submit the form. Please try again.'
        );
      }

      // Show success dialog if submission is successful
      setOpenSuccessDialog(true);
    } catch (error) {
      console.warn(error);
    } finally {
    }
  };

  const handleCloseSuccessDialog = () => {
    setOpenSuccessDialog(false);
  };

  return (
    <>
      <Box
        sx={{
          position: 'relative',
          py: { xs: 6, md: 12 },
          minHeight: '88vh',
          px: { xs: 2, md: 8 },
        }}
      >
        {/* Background Image */}
        <Box
          component={motion.div}
          initial={{ opacity: 0.7, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'url(/home.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            zIndex: 0,
          }}
        />

        {/* Yellow Overlay */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            background: 'rgba(255, 187, 1, 0.3)',
            width: '100%',
            zIndex: 1,
          }}
        />

        <Box
          sx={{
            position: 'relative',
            zIndex: 2,
            height: '50%',
            display: 'flex',
          }}
        >
          <Grid
            container
            spacing={4}
            alignItems='flex-start'
          >
            {/* Left Content */}
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography
                sx={{
                  typography: 'h2',
                  fontSize: { md: '50px', xs: '30px' },
                  maxWidth: { xs: '85%', md: '80%', sm: '60%' },
                  mb: 2,
                  mt: 5,
                  color: 'common.white',
                  textShadow: '0px 2px 4px rgba(0,0,0,0.5)',
                }}
              >
                {heading}
              </Typography>

              <Typography
                sx={{
                  typography: { md: 'h4', xs: 'body1' },
                  color: 'common.white',
                  maxWidth: { xs: '90%', md: '75%', sm: '80%' },
                  textShadow: '0px 1px 3px rgba(0,0,0,0.5)',
                  mb: 1,
                }}
              >
                {subHeading1}
              </Typography>
              <Typography
                sx={{
                  typography: { md: 'h4', xs: 'body1' },
                  color: 'common.white',
                  maxWidth: { xs: '90%', md: '75%', sm: '80%' },
                  textShadow: '0px 1px 3px rgba(0,0,0,0.5)',
                  mb: 3,
                }}
              >
                {subHeading2}
              </Typography>

              <Button
                variant='contained'
                size='large'
                onClick={() => router.push(`/${locale}${LINK_HREF.ABOUT_US}`)}
                sx={{
                  borderRadius: 8,
                  px: { xs: 4, md: 5 },
                  py: 2,
                  my: { xs: 1, md: 3 },
                  color: 'common.white',
                  bgcolor: 'primary.main',
                }}
              >
                {button}
              </Button>
            </Grid>

            {/* Right Contact Form */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                sx={{
                  py: 2,
                  px: 3.5,
                  color: 'common.white',
                  bgcolor: 'rgba(0,0,0,0.3)',
                  boxShadow: 3,
                  mt: { xs: -2, md: -6 },
                }}
              >
                <ContactUsForm
                  onHomePage={true}
                  onSubmit={handleSubmit}
                />
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>
      {/* Success Dialog */}
      <Dialog
        open={openSuccessDialog}
        onClose={handleCloseSuccessDialog}
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
      >
        <Box
          textAlign='center'
          pt={3}
        >
          <CheckCircleIcon
            color='success'
            sx={{ fontSize: 60 }}
          />
        </Box>
        <DialogTitle
          variant='h3'
          color='green'
          id='alert-dialog-title'
          textAlign='center'
        >
          {submissionTitle}
        </DialogTitle>
        <DialogContent>
          <DialogContentText
            id='alert-dialog-description'
            textAlign='center'
          >
            {submissionDescription}
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
          <Button
            onClick={handleCloseSuccessDialog}
            autoFocus
            variant='contained'
            color='primary'
            size='large'
          >
            {backButton}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default HeroSection;
