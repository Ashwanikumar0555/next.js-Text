'use client';
import { AppBar, Toolbar, IconButton, Typography, Box, Button } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

export default function MuiAppBarPage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>/mui/navigation/appbar</Typography>
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" aria-label="menu" color="inherit">
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Demo AppBar
          </Typography>
          <Button color="inherit">Login</Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
