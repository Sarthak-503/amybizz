type TextTransform = 'none' | 'capitalize' | 'uppercase' | 'lowercase';

import { Poppins } from 'next/font/google';

const poppins = Poppins({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
});
type TypographyStyle = {
  fontSize?: string;
  fontWeight?: number;
  lineHeight?: number;
  letterSpacing?: string;
  textTransform?: TextTransform;
  fontFamily?: string;
  color?: string;
  textDecoration?: string;
};

type Typography = {
  fontFamily: string;
  body1: TypographyStyle;
  body2: TypographyStyle;
  button: TypographyStyle;
  caption: TypographyStyle;
  subtitle1: TypographyStyle;
  subtitle2: TypographyStyle;
  overline: TypographyStyle;
  h1: TypographyStyle;
  h2: TypographyStyle;
  h3: TypographyStyle;
  h3semibold: TypographyStyle;
  h4: TypographyStyle;
  h5: TypographyStyle;
  h6: TypographyStyle;
};

export const createTypography = (): Typography => {
  return {
    fontFamily: poppins.style.fontFamily,
    h1: {
      fontSize: '3.5rem',
      fontWeight: 600,
      lineHeight: 1.2,
      letterSpacing: '0px',
    },
    h2: {
      fontSize: '3rem',
      fontWeight: 500,
      lineHeight: 1.15,
      letterSpacing: '0px',
    },
    h3: {
      fontSize: '2rem',
      fontWeight: 600,
      lineHeight: 1.15,
      letterSpacing: '0px',
    },
    h3semibold: {
      fontSize: '2.5rem',
      fontWeight: 600,
      lineHeight: 1.15,
      letterSpacing: '0px',
    },
    h4: {
      fontSize: '1.3rem',
      fontWeight: 400,
      lineHeight: 1.5,
      letterSpacing: '0px',
    },
    h5: {
      fontSize: '1.13rem',
      fontWeight: 400,
      lineHeight: 1.5,
      letterSpacing: '0px',
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 400,
      lineHeight: 1.5,
      letterSpacing: '0px',
    },
    body1: {
      fontSize: '1rem',
      fontWeight: 400,
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 400,
    },
    button: {
      fontSize: '0.875rem',
      fontWeight: 600,
      textTransform: 'uppercase',
    },
    caption: {
      fontSize: '0.8rem',
      fontWeight: 400,
      color: '#808080',
    },
    subtitle1: {
      fontSize: '1rem',
      fontWeight: 400,
      lineHeight: 1.3,
    },
    subtitle2: {
      fontSize: '0.85rem',
      fontWeight: 500,
    },
    overline: {
      fontSize: '0.75rem',
      fontWeight: 600,
      textTransform: 'uppercase',
    },
  };
};
