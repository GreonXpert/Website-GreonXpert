'use client';
// Shown when the backend did not answer, so a real story never turns into a 404.
import React from 'react';
import { Box, Typography } from '@mui/material';
import { T, CtaButton } from '../Home/common';
import { useContent } from '../../site/runtime';
import pageCopy from '../../content/stories';

export default function StoryUnavailable() {
  const tx = useContent(pageCopy, 'storyPage');
  const { seeAllStories } = useContent(pageCopy, 'storiesPage');
  return (
    <Box component="main" sx={{ minHeight: '70vh', display: 'grid', placeItems: 'center', px: 3, pt: 14, pb: 8, bgcolor: T.surface, textAlign: 'center' }}>
      <div>
        <Typography component="h1" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 26, md: 34 }, letterSpacing: '-0.02em', color: T.ink, mb: 3 }}>{tx.couldntLoad}</Typography>
        <CtaButton href="/sustainability-stories">{seeAllStories}</CtaButton>
      </div>
    </Box>
  );
}
