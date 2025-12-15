'use client';
import ContactUsForm from '@/form/contact-us';
import { ContactFormValues } from '@/types';
import {
  Box,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';
import React from 'react';
import ContactUsInfo from '@/components/common/ContactUsInfo';
import { SubmitHandler } from 'react-hook-form';
import { GOOGLE_EXCEL_URL } from '@/constants';

import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import useTranslation from '@/hooks/useTranslation';
const ContactUs = () => {
  const { submissionTitle, submissionDescription, backButton } = useTranslation(
    {
      keys: ['submissionTitle', 'submissionDescription', 'backButton'],
      module: 'formSubmission',
    }
  );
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
        my={{ xs: 4, md: 12.5 }}
        px={{ xs: 3, md: 7.5 }}
      >
        <Grid
          container
          spacing={{ xs: 0, sm: 8, md: 15 }}
        >
          <Grid size={{ xs: 12, md: 5 }}>
            <ContactUsInfo />
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <ContactUsForm
              onHomePage={false}
              onSubmit={handleSubmit}
            />
          </Grid>
        </Grid>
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

export default ContactUs;
