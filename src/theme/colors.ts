import { alpha } from '@mui/material/styles';

type Color = {
  lightest: string;
  light: string;
  main: string;
  dark: string;
  darkest: string;
  contrastText: string;
  alpha4?: string;
  alpha8?: string;
  alpha12?: string;
  alpha30?: string;
  alpha50?: string;
  text?: string;
};

const withAlphas = (color: Color): Color => {
  return {
    ...color,
    alpha4: alpha(color.main, 0.04),
    alpha8: alpha(color.main, 0.08),
    alpha12: alpha(color.main, 0.12),
    alpha30: alpha(color.main, 0.3),
    alpha50: alpha(color.main, 0.5),
  };
};

export const neutral: Record<number, string> = {
  50: '#F8F9FA',
  100: '#F3F4F6',
  200: '#E5E7EB',
  300: '#D2D6DB',
  400: '#9DA4AE',
  500: '#6C737F',
  600: '#4D5761',
  700: '#2F3746',
  800: '#1C2536',
  900: '#111927',
};

export const blue: Color = withAlphas({
  lightest: '#E6F0F7',
  light: '#7A9CB8',
  main: '#102f4c',
  dark: '#0A1F33',
  darkest: '#05111D',
  contrastText: '#FFFFFF',
});

export const black: Color = withAlphas({
  lightest: '#E0E0E0',
  light: '#343640', // secondary
  main: '#000000',
  dark: '#212121',
  darkest: '#000000',
  contrastText: '#FFFFFF',
  text: '#6E6E6E', // third
});

export const grey: Color = withAlphas({
  lightest: '#808080',
  light: '#667085',
  main: '#EAEEEA', // home bg-color
  dark: '#808080',
  darkest: '#808080',
  contrastText: '#808080',
  text: '#808080',
});
export const yellow = {
  lightest: '#FFF9CC', // very soft pastel yellow
  light: '#FFEB66', // light yellow
  main: '#EFD318', // your given main
  dark: '#C7AB00', // deeper mustard
  darkest: '#7A6A00', // very dark olive yellow
  contrastText: '#000000',
  text: '#333333',
};

export const white: Color = withAlphas({
  lightest: '#FFFFFF',
  light: '#FFFFFF',
  main: '#FFFFFF',
  dark: '#F5F5F5',
  darkest: '#E0E0E0',
  contrastText: '#000000',
});

export const success: Color = withAlphas({
  lightest: '#F0FDF9',
  light: '#3FC79A',
  main: '#10B981',
  dark: '#0B815A',
  darkest: '#134E48',
  contrastText: '#FFFFFF',
});

export const info: Color = withAlphas({
  lightest: '#ECFDFF',
  light: '#CFF9FE',
  main: '#06AED4',
  dark: '#0E7090',
  darkest: '#164C63',
  contrastText: '#FFFFFF',
});

export const warning: Color = withAlphas({
  lightest: '#FFFAEB',
  light: '#FEF0C7',
  main: '#F79009',
  dark: '#B54708',
  darkest: '#7A2E0E',
  contrastText: '#FFFFFF',
});

export const error: Color = withAlphas({
  lightest: '#FEF3F2',
  light: '#FEE4E2',
  main: '#F04438',
  dark: '#B42318',
  darkest: '#7A271A',
  contrastText: '#FFFFFF',
});
