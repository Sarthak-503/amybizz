'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Button,
  Card,
  Grid,
  Typography,
  CardContent,
} from '@mui/material';
import { useLocale } from 'next-intl';
import Image from 'next/image';

// Benefits data
const benefitsData = [
  {
    id: 'cost-effective',
    heading: 'Cost-Effective Solutions',
    description:
      'Why hire full-time staff when you can access professional expertise at a fraction of the cost? Outsourcing eliminates overheads like salaries, training, and benefits.',
    image: '/assets/webp/benefits1.webp',
  },
  {
    id: 'regulatory-compliance',
    heading: 'Regulatory Compliance',
    description:
      'Our team stays current with UAE laws, VAT regulations, and tax updates to ensure your business is always compliant—avoiding costly errors or penalties.',
    image: '/assets/webp/benefits2.webp',
  },
  {
    id: 'focus-core-operations',
    heading: 'Focus on Core Operations',
    description:
      'Let your internal team concentrate on marketing, customer service, and expansion, while we take care of financial management with precision.',
    image: '/assets/webp/benefits3.webp',
  },
  {
    id: 'accuracy-efficiency',
    heading: 'Accuracy & Efficiency',
    description:
      'We use modern accounting software and processes to deliver high-quality, error-free reporting that supports better decision-making and audit preparedness.',
    image: '/assets/webp/benefits4.webp',
  },
  {
    id: 'scalable-services',
    heading: 'Scalable Services',
    description:
      "As your business grows, so do your accounting needs. Our services scale with you—whether it's adding payroll support, MIS reports, or full tax advisory.",
    image: '/assets/webp/benefits5.webp',
  },
  {
    id: 'informed-decisions',
    heading: 'Informed Business Decisions',
    description:
      'With real-time insights and performance reports, we help you track your financial health, monitor expenses, and plan for the future.',
    image: '/assets/webp/benefits6.webp',
  },
];

const BenefitsOfAccounting = () => {
  const router = useRouter();
  const locale = useLocale();

  const handleContactUs = () => {
    // Navigate to contact page or open modal
    router.push(`/${locale}/contact-us`);
  };

  return (
    <>
      <Box
        sx={{
          textAlign: { xs: 'left', md: 'center' },
          px: 1,
          my: { md: 8.5, xs: 2 },
        }}
      >
        <>
          <Typography
            typography={{ xs: 'h4', md: 'h3' }}
            textAlign={'center'}
            color='secondary.main'
          >
            Benefits of Outsourcing Accounting Services in UAE
          </Typography>
          <Typography
            variant='h4'
            sx={{
              textAlign: 'center',
              my: { xs: 3, md: 1 },
              mx: 'auto',
              color: 'text.main',
              maxWidth: { xs: '90%', md: '80%' },
              typography: { xs: 'h6', md: 'h5' },
              lineHeight: 1.6,
            }}
          >
            At AMY Bizz FZE, we provide outsourced accounting services that
            enable businesses to focus on growth while we handle the numbers.
            Here&apos;s why outsourcing with us makes strategic sense:
          </Typography>
        </>

        <Box
          my={{ xs: 2, md: 5 }}
          display={'flex'}
          flexDirection='column'
          justifyContent={'center'}
        >
          <Grid
            container
            justifyContent='start'
            spacing={6}
            px={{ md: 6.25, xs: 1 }}
          >
            {benefitsData.map((category, index) => (
              <Grid
                key={index}
                size={{ xs: 12, sm: 6, md: 4 }}
              >
                <Card
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    minHeight: '25rem',
                    cursor: 'pointer',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 6,
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  <Image
                    src={category.image}
                    alt={category.heading}
                    width={322}
                    height={250}
                    style={{ width: '100%' }}
                  />

                  {/* White bottom part for text */}
                  <CardContent
                    sx={{
                      textAlign: 'start',
                      overflow: 'hidden',
                      width: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <Typography
                      variant='h4'
                      sx={{
                        fontWeight: '500',
                        textAlign: 'left',
                        color: 'common.black',
                        mb: 0.5,
                      }}
                    >
                      {category.heading}
                    </Typography>
                    <Typography
                      variant='h6'
                      sx={{
                        color: 'text.main',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        flexGrow: 1,
                      }}
                    >
                      {category.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          {/* CTA Section */}
          <Button
            variant='contained'
            size='large'
            onClick={handleContactUs}
            sx={{ borderRadius: 4, mx: 'auto', my: 6 }}
          >
            Get Started
          </Button>
        </Box>
      </Box>
    </>
  );
};

export default BenefitsOfAccounting;
