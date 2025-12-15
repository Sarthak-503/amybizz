import React from 'react';
import Box from '@mui/material/Box';

export const getColoredText = (
  text: string,
  defaultColor: string = 'black',
  lastWordColor: string = '#E94529'
) => {
  const words = text.split(' ');

  return (
    <>
      {words.map((word, index) => (
        <Box
          key={index}
          component='span'
          sx={{
            color: index === words.length - 1 ? lastWordColor : defaultColor,
            display: 'inline', // Ensure inline text flow
          }}
        >
          {word}
          {index < words.length - 1 && '\u00A0'}
        </Box>
      ))}
    </>
  );
};
