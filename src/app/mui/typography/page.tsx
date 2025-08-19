'use client';
import { Box, Typography, Stack } from '@mui/material';

export default function MuiTypographyPage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>/mui/typography</Typography>
      <Stack spacing={1}>
        <Typography variant="h1">h1 Heading</Typography>
        <Typography variant="h2">h2 Heading</Typography>
        <Typography variant="h3">h3 Heading</Typography>
        <Typography variant="h4">h4 Heading</Typography>
        <Typography variant="body1">Body1 text example.</Typography>
        <Typography variant="body2" color="text.secondary">Body2 secondary text.</Typography>
      </Stack>
    </Box>
  );
}
