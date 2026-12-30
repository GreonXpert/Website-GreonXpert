'use client';
// MUI + Emotion for the App Router: styles are collected during server render
// so the first paint is already styled (no flash), then hydrated on the client.
import { useMemo } from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { CssBaseline, ThemeProvider } from '@mui/material';
import makeTheme from '../theme';

export default function ThemeRegistry({ colors, children }) {
  const { accent, accentDark, accentLight, teal } = colors;
  const theme = useMemo(() => makeTheme({ accent, accentDark, accentLight, teal }), [accent, accentDark, accentLight, teal]);
  return (
    <AppRouterCacheProvider options={{ key: 'mui' }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
