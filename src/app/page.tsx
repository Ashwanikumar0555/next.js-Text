'use client';

import Link from 'next/link';
import { Box, Typography, List, ListItemButton, ListItemText, Divider } from '@mui/material';

export default function Home() {
  const muiRoutes = [
    '/mui/drawer',
    '/mui/button',
    '/mui/card',
    '/mui/dialog',
    '/mui/typography',
    '/mui/navigation/appbar',
    '/mui/navigation/tabs',
  ];

  const apiRoutes = [
    '/api/posts',
    '/api/posts/3',
    '/api/create',
    '/api/update/1',
    '/api/delete/1',
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Home</Typography>

      <Typography variant="h6" gutterBottom>MUI Demo Routes</Typography>
      <List>
        {muiRoutes.map((r) => (
          <ListItemButton key={r} component={Link} href={r}>
            <ListItemText primary={r} />
          </ListItemButton>
        ))}
      </List>

      <Divider sx={{ my: 3 }} />

      <Typography variant="h6" gutterBottom>Dynamic Routes</Typography>
      <List>
        <ListItemButton component={Link} href="/profile/jenil">
          <ListItemText primary="/profile/jenil" />
        </ListItemButton>
        <ListItemButton component={Link} href="/blog/101">
          <ListItemText primary="/blog/101" />
        </ListItemButton>
      </List>

      <Divider sx={{ my: 3 }} />

      <Typography variant="h6" gutterBottom>API Demo Routes</Typography>
      <List>
        {apiRoutes.map((r) => (
          <ListItemButton key={r} component={Link} href={r}>
            <ListItemText primary={r} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}
