'use client';
import { useState } from 'react';
import { Box, Typography, Tabs, Tab } from '@mui/material';

export default function MuiTabsPage() {
  const [value, setValue] = useState(0);
  return (
    <Box>
      <Typography variant="h4" gutterBottom>/mui/navigation/tabs</Typography>
      <Tabs value={value} onChange={(_, v) => setValue(v)}>
        <Tab label="Tab One" />
        <Tab label="Tab Two" />
        <Tab label="Tab Three" />
      </Tabs>
      <Box sx={{ mt: 2 }}>
        <Typography>Selected Tab Index: {value}</Typography>
      </Box>
    </Box>
  );
}
