import { FirstSectionProps } from '@/types';
import { Box, Grid, Typography } from '@mui/material';
import Image from 'next/image';
export const SectionOne: React.FC<FirstSectionProps> = ({ section, t }) => (
  <>
    <Grid
      container
      sx={{ alignItems: 'stretch' }}
    >
      <Grid size={{ xs: 12, md: 6 }}>
        <Box sx={{ my: 1, height: '100%' }}>
          <Typography
            variant='h4'
            gutterBottom
            sx={{
              fontWeight: 'bold',
              color: 'secondary.main',
            }}
          >
            {t(section.heading)}
          </Typography>
          {section.subHeading.map((subHead, i) => (
            <Typography
              key={i}
              variant='h5'
              sx={{ mb: 2 }}
            >
              {t(subHead)}
            </Typography>
          ))}
        </Box>
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Box
          sx={{
            height: '100%',
            ml: { xs: 0, md: '4rem' },
            py: '1rem',
          }}
        >
          <Image
            src={section.imageUrl}
            alt={t(section.heading)}
            width={600}
            height={400}
            style={{
              borderRadius: '1rem',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </Box>
      </Grid>
    </Grid>
  </>
);

export const SectionTwo: React.FC<FirstSectionProps> = ({ section, t }) => (
  <Grid
    container
    sx={{ alignItems: 'stretch' }}
  >
    <Grid size={{ xs: 12, md: 6 }}>
      <Box
        sx={{
          height: '100%',
          mr: { xs: 0, md: '4rem' },
          py: '1rem',
        }}
      >
        <Image
          src={section.imageUrl}
          alt={t(section.heading)}
          width={600}
          height={400}
          style={{
            borderRadius: '1rem',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </Box>
    </Grid>
    <Grid
      size={{ xs: 12, md: 6 }}
      sx={{
        display: 'flex',
        justifyContent: 'center', // horizontal center
        alignItems: 'center',
      }}
    >
      <Box>
        <Typography
          variant='h4'
          gutterBottom
          sx={{
            fontWeight: 'bold',
            color: 'secondary.main',
            textAlign: 'left',
          }}
        >
          {t(section.heading)}
        </Typography>

        {section.subHeading.map((subHead, i) => (
          <Typography
            key={i}
            variant='h5'
            sx={{ mb: 2, textAlign: 'left' }} // optional
          >
            {t(subHead)}
          </Typography>
        ))}
      </Box>
    </Grid>
  </Grid>
);

export const SectionThree: React.FC<FirstSectionProps> = ({ section, t }) => (
  <>
    <Grid
      container
      sx={{ alignItems: 'stretch' }}
    >
      <Grid size={{ xs: 12, md: 6 }}>
        <Box sx={{ my: 1, height: '100%' }}>
          <Typography
            variant='h4'
            gutterBottom
            sx={{
              fontWeight: 'bold',
              color: 'secondary.main',
            }}
          >
            {t(section.heading)}
          </Typography>
          {section.subHeading.map((subHead, i) => (
            <Typography
              key={i}
              variant='h5'
              sx={{ mb: 2 }}
            >
              {t(subHead)}
            </Typography>
          ))}
        </Box>
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Box
          sx={{
            height: '100%',
            ml: { xs: 0, md: '4rem' },
            py: '1rem',
          }}
        >
          <Image
            src={section.imageUrl}
            alt={t(section.heading)}
            width={600}
            height={400}
            style={{
              borderRadius: '1rem',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </Box>
      </Grid>
    </Grid>
  </>
);
