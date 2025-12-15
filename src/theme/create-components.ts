import {
  Components,
  createTheme,
  filledInputClasses,
  inputLabelClasses,
  Palette,
  paperClasses,
  tableCellClasses,
} from '@mui/material';
import { black, grey, neutral } from './colors';

type Config = {
  palette: Palette;
};

const muiTheme = createTheme();

export function createComponents(config: Config): Components {
  const { palette } = config;

  // Common Label styles for all fields
  const commonInputLabelStyles = {
    fontSize: '12px',
    color: '#1E1E28',
    fontWeight: 400,
  };

  // Common custom styles for text fields
  const commonTextFieldStyles = {
    my: 1.5,
    '& .MuiOutlinedInput-root': {
      transition: 'border-color 0.3s, box-shadow 0.3s',

      '& fieldset': {
        borderColor: '#E3DBD8',
      },

      '&:hover fieldset': {
        borderColor: palette.text.primary,
      },

      '&.Mui-focused fieldset': {
        borderColor: palette.primary.main,
      },

      '&.Mui-error fieldset': {
        borderColor: palette.error.main,
      },
    },

    '& .MuiInputLabel-root': {
      ...commonInputLabelStyles,
      '&.Mui-focused': {
        color: palette.primary.main,
      },
      '&.Mui-error': {
        color: palette.error.main,
      },
    },
    '& .MuiInputBase-input': {
      padding: '12px 18px',
      color: palette.text.primary,
    },
  };

  return {
    MuiAvatar: {
      styleOverrides: {
        root: {
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: 0,
          // backgroundColor: green.main,
          // color: green.contrastText,
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
        },
        containedPrimary: {
          color: 'white',
          borderRadius: '40px',
          backgroundColor: palette.primary.main,
          '&:hover': {
            color: 'black',
            backgroundColor: palette.primary.main,
          },
        },
        containedSecondary: {
          backgroundColor: 'white',
          color: 'black',
          '&:hover': {
            backgroundColor: black.dark,
          },
        },
        sizeSmall: {
          padding: '6px 16px',
        },
        sizeMedium: {
          padding: '8px 20px',
          fontSize: '1rem',
        },
        sizeLarge: {
          padding: '11px 24px',
        },
        textSizeSmall: {
          padding: '7px 12px',
        },
        textSizeMedium: {
          padding: '9px 16px',
        },
        textSizeLarge: {
          padding: '12px 16px',
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          [`&.${paperClasses.elevation1}`]: {
            boxShadow:
              '0px 5px 22px rgba(0, 0, 0, 0.04), 0px 0px 0px 0.5px rgba(0, 0, 0, 0.03)',
          },
        },
      },
    },

    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '32px 24px',
          '&:last-child': {
            paddingBottom: '32px',
          },
        },
      },
    },

    MuiCardHeader: {
      defaultProps: {
        titleTypographyProps: {
          variant: 'h6',
        },
        subheaderTypographyProps: {
          variant: 'body2',
        },
      },
      styleOverrides: {
        root: {
          padding: '32px 24px 16px',
        },
      },
    },

    MuiCssBaseline: {
      styleOverrides: {
        '*': {
          boxSizing: 'border-box',
        },
        html: {
          MozOsxFontSmoothing: 'grayscale',
          WebkitFontSmoothing: 'antialiased',
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100%',
          width: '100%',
        },
        body: {
          display: 'flex',
          flex: '1 1 auto',
          flexDirection: 'column',
          minHeight: '100%',
          width: '100%',
        },
        '#__next': {
          display: 'flex',
          flex: '1 1 auto',
          flexDirection: 'column',
          height: '100%',
          width: '100%',
        },
        '#nprogress': {
          pointerEvents: 'none',
        },
        '#nprogress .bar': {
          backgroundColor: palette.primary.main,
          height: 3,
          left: 0,
          position: 'fixed',
          top: 0,
          width: '100%',
          zIndex: 2000,
        },
      },
    },

    MuiInputBase: {
      styleOverrides: {
        input: {
          '&::placeholder': {
            opacity: 1,
            color: '#000000',
          },
        },
      },
    },

    MuiInput: {
      styleOverrides: {
        input: {
          fontSize: 14,
          marginLeft: 0,
          fontWeight: 500,
          lineHeight: '24px',
          '&::placeholder': {
            color: palette.text.primary,
          },
        },
      },
    },

    MuiFilledInput: {
      styleOverrides: {
        root: {
          backgroundColor: 'transparent',
          borderRadius: 8,
          borderStyle: 'solid',
          borderWidth: 1,
          overflow: 'hidden',
          transition: muiTheme.transitions.create([
            'border-color',
            'box-shadow',
          ]),
          '&:hover': {
            backgroundColor: palette.action.hover,
          },
          '&:before': {
            display: 'none',
          },
          '&:after': {
            display: 'none',
          },
          [`&.${filledInputClasses.disabled}`]: {
            backgroundColor: 'transparent',
          },
          [`&.${filledInputClasses.focused}`]: {
            backgroundColor: 'transparent',
            borderColor: palette.primary.main,
            boxShadow: `${palette.primary.main} 0 0 0 2px`,
          },
          [`&.${filledInputClasses.error}`]: {
            borderColor: palette.error.main,
            boxShadow: `${palette.error.main} 0 0 0 2px`,
          },
        },
        input: {
          fontSize: 14,
          fontWeight: 500,
          lineHeight: '24px',
        },
      },
    },

    // ------------Custom Textfield---------------

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          ...commonTextFieldStyles['& .MuiOutlinedInput-root'],
          '&.Mui-focused': {
            backgroundColor: 'transparent',
            color: '#343640',
          },
          height: '56px',
          '&.MuiInputBase-sizeSmall': {
            height: '35px',
          },
          '&.MuiInputBase-sizeMedium': {
            height: '45px',
          },

          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#343640',
          },

          // Separate styles for multiline text field
          '&.MuiInputBase-multiline': {
            padding: '0px 14px',
            height: 'auto',
            minHeight: '80px',
            alignItems: 'flex-start',
            '&.Mui-error': {
              borderColor: palette.error.main,
            },
            '& textarea': {
              lineHeight: '20px',
              fontSize: '14px',
              color: palette.text.primary,
              padding: '10px 0',
            },
          },
        },

        input: {
          lineHeight: '20px',
          fontSize: '14px',
          padding: '8px 16px',
          //  padding: '12px 12px 8px 8px',

          '&::placeholder': {
            fontSize: 10,
            color: palette.text.primary,
            opacity: 1,
          },
          '&.MuiInputBase-sizeMedium': {
            fontSize: 14,
            padding: '12px 14px',
          },
        },

        notchedOutline: {
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        },
      },
    },

    MuiFormLabel: {
      styleOverrides: {
        root: {
          fontSize: 12,
          fontWeight: 500,
          marginTop: '1px',
          color: '#717276', //  label color
          [`&.${inputLabelClasses.filled}`]: {
            transform: 'translate(12px, 18px) scale(1)',
          },
          [`&.${inputLabelClasses.shrink}`]: {
            [`&.${inputLabelClasses.standard}`]: {
              transform: 'translate(0, -1.5px) scale(0.85)',
            },
            [`&.${inputLabelClasses.filled}`]: {
              transform: 'translate(12px, 6px) scale(0.85)',
            },
            [`&.${inputLabelClasses.outlined}`]: {
              transform: 'translate(14px, -9px) scale(0.85)',
            },
          },
          '&.Mui-focused': {
            color: '#343640',
          },
        },
      },
    },

    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
          fontSize: '0.7rem',
          color: '#868787',
          '&.Mui-selected': {
            backgroundColor: '#f0f0f0',
            color: '#434444',
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: '34px',
          height: '34px',
          padding: 0,
          alignItems: 'center',
          border: '1px solid #f0f0f0',
          borderRadius: '10px',
          '& .MuiTabs-indicator': {
            display: 'none',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          borderColor: '#e0e0e0',
          height: 32,
          border: 'none',
          backgroundColor: '#F2F2F2',
          '&:hover': {
            backgroundColor: 'rgb(47 46 46 / 4%)',
            color: '#444648',
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottomColor: palette.divider,
          padding: '15px 16px',
        },
      },
    },

    MuiTableHead: {
      styleOverrides: {
        root: {
          borderBottom: 'none',
          [`& .${tableCellClasses.root}`]: {
            borderBottom: 'none',
            backgroundColor: neutral[50],
            color: neutral[700],
            fontSize: 12,
            fontWeight: 600,
            lineHeight: 1,
            letterSpacing: 0.5,
            textTransform: 'uppercase',
          },
          [`& .${tableCellClasses.paddingCheckbox}`]: {
            paddingTop: 4,
            paddingBottom: 4,
          },
        },
      },
    },

    // Added for Settings input and Placeholder(Only Text Field)
    MuiTextField: {
      styleOverrides: {
        root: {
          '& input::placeholder': {
            fontSize: '12px',
            opacity: 1,
            color: grey.main,
          },
          '& textarea::placeholder': {
            fontSize: '12px',
            opacity: 1,
            color: 'text.primary',
          },
        },
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'white',
          color: palette.text.primary,
          boxShadow: 'none',
        },
      },
    },

    MuiTypography: {
      styleOverrides: {
        root: {
          color: palette.text.primary,
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: 'white',
        },
      },
    },

    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: black.dark,
        },
      },
    },

    MuiDivider: {
      styleOverrides: {
        root: {
          backgroundColor: palette.divider,
        },
      },
    },

    MuiListItem: {
      styleOverrides: {
        root: {
          '&$selected': {
            backgroundColor: palette.action.selected,
            '&:hover': {
              backgroundColor: palette.action.selected,
            },
          },
        },
      },
    },

    MuiBottomNavigation: {
      styleOverrides: {
        root: {
          backgroundColor: black.main,
          color: black.contrastText,
        },
      },
    },
  };
}
