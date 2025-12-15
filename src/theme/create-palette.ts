import { Palette, PaletteOptions, alpha } from '@mui/material/styles';
import { black, error, grey, white, blue, yellow } from './colors';

type CommonColors = {
  black: string;
  white: string;
};

type SecondaryPalette = {
  main: string;
  light: string;
  dark: string;
  contrastText: string;
};

type PaletteAugmentColorOptions = {
  color: string;
};

type AugmentColorFunction = (
  options: PaletteAugmentColorOptions
) => SecondaryPalette;

interface CustomPalette extends PaletteOptions {
  common: CommonColors;
  secondary: SecondaryPalette;
  getContrastText: (background: string) => string;
  augmentColor: AugmentColorFunction;
  mode: 'light' | 'dark';
}

export function createPalette(): Palette {
  const getContrastText = (background: string): string => {
    const lightTextColor = black.main;
    const darkTextColor = white.main;
    const contrastThreshold = 0.5;

    const luminance = (color: string) => {
      const rgb = parseInt(color.slice(1), 16);
      const r = (rgb >> 16) & 0xff;
      const g = (rgb >> 8) & 0xff;
      const b = (rgb >> 0) & 0xff;
      return (r * 0.299 + g * 0.587 + b * 0.114) / 255;
    };

    const bgLuminance = luminance(background);
    return bgLuminance > contrastThreshold ? lightTextColor : darkTextColor;
  };

  const augmentColor: AugmentColorFunction = (options) => {
    const mainColor = options.color;
    return {
      main: mainColor,
      light: alpha(mainColor, 0.7),
      dark: alpha(mainColor, 0.3),
      contrastText: getContrastText(mainColor),
    };
  };

  const customPalette: CustomPalette = {
    common: {
      black: black.main,
      white: white.main,
    },
    contrastThreshold: 3,
    tonalOffset: 0.2,
    action: {
      active: blue.main,
      disabled: alpha(black.main, 0.38),
      disabledBackground: alpha(black.main, 0.12),
      focus: alpha(black.main, 0.16),
      hover: alpha(black.main, 0.04),
      selected: alpha(black.main, 0.12),
    },
    background: {
      default: white.main,
      paper: white.main,
    },
    divider: '#F2F4F7',
    mode: 'light',
    primary: {
      main: yellow.main,
      light: yellow.light,
      dark: yellow.dark,
      contrastText: yellow.contrastText,
    },
    secondary: {
      main: black.main, // normal black
      light: black.light, // second
      dark: yellow.main,
      contrastText: black.contrastText,
    },
    error: {
      main: error.main,
      light: error.light,
      dark: error.dark,
      contrastText: error.contrastText,
    },
    text: {
      primary: black.text, // third
      secondary: grey.main, // home bg-color
      disabled: alpha(black.main, 0.38),
    },
    getContrastText,
    augmentColor,
  };

  return customPalette as Palette;
}
