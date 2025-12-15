import { Box, Divider, Typography } from '@mui/material';
import Image from 'next/image';
import { CustomersProps } from '@/types';
import { useEffect, useRef, useState } from 'react';
import { DEFAULT_SCROLL_DURATION, SCROLL_SPEED } from '@/constants';
import useTranslation from '@/hooks/useTranslation';

const Customers: React.FC<CustomersProps> = ({ customers, user }) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [duration, setDuration] = useState(DEFAULT_SCROLL_DURATION);
  const { customerLogoImage } = useTranslation({
    keys: ['customerLogoImage'],
    module: 'customerImage',
  });
  useEffect(() => {
    if (scrollRef.current) {
      // total width of one set (since we duplicate logos for infinite effect)
      const totalWidth = scrollRef.current.scrollWidth / 2;
      setDuration(totalWidth / SCROLL_SPEED);
    }
  }, [customers]);

  return (
    <Box
      mb={{ xs: 2, md: 12 }}
      mx={{ xs: 0, md: 4 }}
    >
      {/* Title with dividers */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          my: 4,
        }}
      >
        <Box minWidth={{ md: '30%', xs: '10%' }}>
          <Divider sx={{ borderColor: '#E16539', borderBottomWidth: 1 }} />
        </Box>

        <Typography
          variant='h5'
          sx={{ color: '#E16539', mx: 2 }}
        >
          {user}
        </Typography>

        <Box minWidth={{ md: '30%', xs: '10%' }}>
          <Divider sx={{ borderColor: '#E16539', borderBottomWidth: 1 }} />
        </Box>
      </Box>

      {/* Logos Marquee */}
      <Box sx={{ overflow: 'hidden', width: '90%', mx: 'auto' }}>
        <Box
          ref={scrollRef}
          sx={{
            display: 'flex',
            gap: 8,
            width: 'max-content',
            animation: `${duration}s linear infinite scroll`,
            '@keyframes scroll': {
              '0%': { transform: 'translateX(0)' },
              '100%': { transform: 'translateX(-50%)' },
            },
          }}
        >
          {/* duplicate logos for smooth infinite loop */}
          {[...customers, ...customers].map((logo, idx) => (
            <Box
              key={`${logo}-${idx}`}
              sx={{
                flexShrink: 0,
                width: 100,
                height: 50,
                position: 'relative',
              }}
            >
              <Image
                src={logo}
                alt={customerLogoImage}
                fill
                style={{ objectFit: 'contain' }}
              />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Customers;
