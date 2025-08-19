'use client';
import { useState } from 'react';
import { Box, Typography, Button, Drawer, List, ListItemButton, ListItemText } from '@mui/material';

export default function MuiDrawerPage() {
  const [open, setOpen] = useState(false);
  return (
    <Box>
      <Typography variant="h4" gutterBottom>/mui/drawer</Typography>
      <Button variant="contained" onClick={() => setOpen(true)}>Open Drawer</Button>
      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 260, p: 2 }} role="presentation" onClick={() => setOpen(false)}>
          <Typography variant="h6" gutterBottom>Menu</Typography>
          <List>
            <ListItemButton><ListItemText primary="Item One" /></ListItemButton>
            <ListItemButton><ListItemText primary="Item Two" /></ListItemButton>
            <ListItemButton><ListItemText primary="Item Three" /></ListItemButton>
          </List>
        </Box>
      </Drawer>
    </Box>
  );
}
