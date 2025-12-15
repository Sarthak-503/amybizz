'use client';
import { Box, Button, Grid, TextField, Typography } from '@mui/material';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { MuiTelInput } from 'mui-tel-input';
import { useContactUsValidationSchema } from '@/validations/contact-us';
import { ContactFieldName, ContactFormProps, ContactFormValues } from '@/types';
import { initialContactFormValues } from '@/states';
import useTranslation from '@/hooks/useTranslation';
import { getTextFieldStyles } from '@/utils/text-field-styles';

export const ContactUsForm: React.FC<ContactFormProps> = ({
  onSubmit,
  onHomePage,
}) => {
  const contactFormSchema = useContactUsValidationSchema();
  const methods = useForm<ContactFormValues>({
    defaultValues: initialContactFormValues,
    resolver: yupResolver(contactFormSchema),
  });

  const { name, email, phone, message, submit } = useTranslation({
    keys: ['name', 'email', 'phone', 'message', 'submit'],
    module: 'contactUsForm',
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = methods;

  return (
    <>
      <FormProvider {...methods}>
        <Box
          my={onHomePage ? 0 : 1}
          sx={{
            // flexGrow: 1,
            maxWidth: '100%',
            backgroundColor: onHomePage ? 'transparent' : 'common.white',
          }}
        >
          <Box
            display={'flex'}
            mb={2}
          >
            <Typography
              variant='h3'
              color={onHomePage ? 'common.white' : 'common.black'}
            >
              Contact{' '}
            </Typography>
            <Typography
              variant='h3'
              color='primary.main'
              mx={2}
            >
              {' '}
              Form{' '}
            </Typography>
          </Box>
          <Box>
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
            >
              <Grid
                container
                spacing={3}
              >
                {/* Name Field */}
                <Grid size={12}>
                  <Controller
                    name={ContactFieldName.NAME}
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                      <TextField
                        size={onHomePage ? 'small' : 'medium'}
                        {...field}
                        fullWidth
                        label={name}
                        error={!!error}
                        helperText={error?.message}
                        required
                        sx={getTextFieldStyles(onHomePage)}
                      />
                    )}
                  />
                </Grid>

                {/* Email Field */}
                <Grid size={12}>
                  <Controller
                    name={ContactFieldName.EMAIL}
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                      <TextField
                        size={onHomePage ? 'small' : 'medium'}
                        {...field}
                        fullWidth
                        label={email}
                        type='email'
                        error={!!error}
                        helperText={error?.message}
                        required
                        sx={getTextFieldStyles(onHomePage)}
                      />
                    )}
                  />
                </Grid>

                {/* Phone Field */}
                <Grid size={{ xs: 12 }}>
                  <Controller
                    name={ContactFieldName.PHONE}
                    control={control}
                    render={({ field }) => (
                      <MuiTelInput
                        size={onHomePage ? 'small' : 'medium'}
                        {...field}
                        label={phone}
                        error={!!errors.phone}
                        defaultCountry='AE'
                        fullWidth
                        helperText={errors.phone?.message}
                        required
                        sx={getTextFieldStyles(onHomePage)}
                      />
                    )}
                  />
                </Grid>

                {/* Message Field */}
                <Grid size={{ xs: 12 }}>
                  <Controller
                    name={ContactFieldName.MESSAGE}
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                      <TextField
                        size={onHomePage ? 'small' : 'medium'}
                        {...field}
                        fullWidth
                        label={message}
                        error={!!error}
                        helperText={error?.message}
                        multiline
                        rows={4}
                        required
                        sx={getTextFieldStyles(onHomePage)}
                      />
                    )}
                  />
                </Grid>

                {/* Submit Button */}
                <Grid
                  size={{ xs: 12 }}
                  justifyContent='flex-end'
                >
                  <Button
                    variant='contained'
                    size='large'
                    sx={{
                      color: 'common.white',
                      borderRadius: 3,
                    }}
                    type='submit'
                  >
                    {submit}
                  </Button>
                </Grid>
              </Grid>
            </form>
          </Box>
        </Box>
      </FormProvider>
    </>
  );
};

export default ContactUsForm;
