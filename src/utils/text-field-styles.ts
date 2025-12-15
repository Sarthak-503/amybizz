import { SxProps, Theme } from '@mui/material';

export const getTextFieldStyles = (onHomePage: boolean): SxProps<Theme> => ({
  '& .MuiOutlinedInput-root': {
    color: onHomePage ? 'common.white' : 'text.primary',
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: onHomePage ? 'common.white' : 'text.primary',
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: 'common.black',
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: 'common.black',
    },
    input: {
      color: onHomePage ? 'common.white' : 'text.primary',
    },
  },
  '& .MuiInputLabel-root': {
    color: onHomePage ? 'common.white' : 'text.primary',
    '&.Mui-focused': {
      color: 'common.black',
    },
  },
});
