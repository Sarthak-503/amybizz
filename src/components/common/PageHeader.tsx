import { PageHeaderProps } from '@/types';
import { Box, Typography, IconButton } from '@mui/material';
import React, { useState, useEffect, useRef } from 'react';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const SLIDE_INTERVAL = 1800; // 1.8 seconds

const PageHeader: React.FC<PageHeaderProps> = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultiple = items.length > 1;

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoSlide = () => {
    stopAutoSlide(); // Clear any existing
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    }, SLIDE_INTERVAL);
  };

  const stopAutoSlide = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (hasMultiple) startAutoSlide();
    return stopAutoSlide;
  }, [hasMultiple, items.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
    startAutoSlide(); // reset timer
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    startAutoSlide(); // reset timer
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
    startAutoSlide(); // reset timer
  };

  const currentItem = items[currentIndex];

  return (
    <Box
      display='flex'
      justifyContent='center'
      alignItems='center'
      sx={{
        py: { xs: 5, md: 4 },
        background: 'linear-gradient(to right, #FBF0D4 40%, #fff4adff 100%)',
        minHeight: '100%',
        position: 'relative',
      }}
    >
      {/* Content */}
      <Box
        display='flex'
        justifyContent='center'
        flexDirection='column'
        alignItems={{ xs: 'flex-start', md: 'center' }}
        height='100%'
        px={2}
      >
        <Typography
          typography={{ xs: 'h4', md: 'h3' }}
          color='#08070C'
          gutterBottom
          my={{ xs: 1, md: 2 }}
        >
          {currentItem.heading}
        </Typography>
        <Typography
          typography={{ xs: 'h5', md: 'h4' }}
          color='#263E59'
          gutterBottom
          maxWidth={{ md: '60%', xs: '90%' }}
        >
          {currentItem.subHeading}
        </Typography>

        {/* Dots */}
        {hasMultiple && (
          <Box
            display='flex'
            justifyContent={{ xs: 'flex-start', md: 'center' }}
            mt={2}
          >
            {items.map((_, index) => (
              <Box
                key={index}
                onClick={() => handleDotClick(index)}
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  mx: 0.5,
                  cursor: 'pointer',
                  backgroundColor: index === currentIndex ? '#263E59' : '#ccc',
                  transition: 'background-color 0.3s',
                }}
              />
            ))}
          </Box>
        )}
      </Box>

      {/* Left Arrow */}
      {hasMultiple && (
        <IconButton
          onClick={handlePrev}
          aria-label='Previous slide'
          sx={{
            position: 'absolute',
            left: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'white',
            boxShadow: 1,
            '&:hover': { backgroundColor: '#f0f0f0' },
          }}
        >
          <ArrowBackIosNewIcon fontSize='small' />
        </IconButton>
      )}

      {/* Right Arrow */}
      {hasMultiple && (
        <IconButton
          onClick={handleNext}
          sx={{
            position: 'absolute',
            right: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'white',
            boxShadow: 1,
            '&:hover': { backgroundColor: '#f0f0f0' },
          }}
        >
          <ArrowForwardIosIcon fontSize='small' />
        </IconButton>
      )}
    </Box>
  );
};

export default PageHeader;
