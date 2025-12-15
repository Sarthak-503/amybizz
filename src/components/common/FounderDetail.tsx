'use client';
import { Box, Button, Grid, Typography } from '@mui/material';
import Image from 'next/image';
import useTranslations from '@/hooks/useTranslation';
import { useRouter } from 'next/navigation';
import { FounderDetailsProps, LINK_HREF } from '@/types';
import { useLocale } from 'next-intl';
import FounderLogo from '/public/assets/founder-image/founder-image.webp';
import { motion } from 'framer-motion';

const FounderDetail: React.FC<FounderDetailsProps> = ({
  shortDescription = false,
}) => {
  const router = useRouter();
  const locale = useLocale();
  const {
    heading,
    firstDescription,
    secondDescription,
    thirdDescription,
    aboutUsImageTitle,
    button,
  } = useTranslations({
    keys: [
      'heading',
      'firstDescription',
      'secondDescription',
      'thirdDescription',
      'aboutUsImageTitle',
      'button',
    ],
    module: 'foundersDetails',
  });

  return (
    <Grid
      container
      sx={{
        maxHeight: '100%',
        alignItems: 'center',
        mx: { xs: 2, md: 3 },
        my: 6,
      }}
      columnSpacing={{ md: 6, xs: 1 }}
    >
      {/* Left image */}
      <Grid
        size={{ xs: 12, md: 5 }}
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
        component={motion.div}
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <Box
          sx={{
            maxWidth: '100%',
            maxHeight: '80%',
            ml: { xs: '0px', md: '4rem' },
            mb: '5rem',
          }}
        >
          <Image
            src={FounderLogo}
            alt={aboutUsImageTitle}
            width={460}
            height={480}
          />
        </Box>
      </Grid>

      {/* Right about us */}
      <Grid
        size={{ xs: 12, md: 7 }}
        sx={{
          px: { xs: 0, md: 4 },
        }}
        component={motion.div}
        initial={{ x: 100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <Typography
          variant='h3'
          sx={{
            my: { xs: 1.2, md: 1.5 },
            fontSize: '40px',
            color: 'secondary.light',
          }}
        >
          {heading}
        </Typography>

        <Typography
          sx={{
            typography: { xs: 'h6', md: 'h5' },
          }}
        >
          {firstDescription}
        </Typography>
        {!shortDescription && (
          <>
            <Typography
              sx={{
                typography: { xs: 'h6', md: 'h5' },
              }}
            >
              {secondDescription}
            </Typography>
            <Typography
              sx={{
                typography: { xs: 'h6', md: 'h5' },
              }}
            >
              {thirdDescription}
            </Typography>
          </>
        )}

        <Button
          variant='contained'
          onClick={() => {
            router.push(`${locale}${LINK_HREF.ABOUT_US}`);
          }}
          sx={{
            backgroundColor: 'primary.main',
            borderRadius: 10,
            my: 5,
          }}
        >
          {button}
        </Button>
      </Grid>
    </Grid>
  );
};

export default FounderDetail;
