// src/theme/index.js
import { createTheme } from '@mui/material/styles';
import basePalette from './palette';
import typography from './typography';

/** MUI theme with the site's brand colours (see src/site/tokens.js). */
export default function makeTheme(c) {
  const palette = {
    ...basePalette,
    primary: { ...basePalette.primary, main: c.accent, light: c.accentLight, dark: c.accentDark },
    secondary: { ...basePalette.secondary, main: c.teal },
  };
  return createTheme({
  palette,
  typography,
  shape: {
    borderRadius: 6, // was 8
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 16,             // was 20
          padding: '6px 12px',          // was '8px 16px'
          fontSize: '0.7rem',           // scaled to match typography
        },
        contained: {
          boxShadow: '0px 2px 6px rgb(var(--gx-accent-rgb) / 0.25)', // lighter
          '&:hover': {
            boxShadow: '0px 4px 10px rgb(var(--gx-accent-rgb) / 0.35)', // scaled
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 16, // was 20
            '& fieldset': {
              borderColor: '#e9ecef',
            },
            '&:hover fieldset': {
              borderColor: palette.primary.main,
            },
            '&.Mui-focused fieldset': {
              borderColor: palette.primary.main,
            },
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.07)', // smaller/lighter
          borderRadius: 10, // was 12
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.07)', // reduced
        },
      },
    },
    MuiInputAdornment: {
      styleOverrides: {
        root: {
          color: palette.grey[500],
          fontSize: '0.7rem', // smaller adornments
        },
      },
    },
  },
  });
}
