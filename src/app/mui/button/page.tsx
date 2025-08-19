'use client';
import { Box, Typography, Button, Stack } from '@mui/material';

export default function MuiButtonPage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>/mui/button</Typography>
      <Stack direction="row" spacing={2}>
        <Button variant="contained">Contained</Button>
        <Button variant="outlined">Outlined</Button>
        <Button variant="text">Text</Button>
      </Stack>
    </Box>
  );
}
