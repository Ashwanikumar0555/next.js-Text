'use client';

import { PropsWithChildren } from 'react';
import { ThemeProvider, createTheme, CssBaseline, Container } from '@mui/material';

const theme = createTheme();

export default function Providers({ children }: PropsWithChildren) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="md" sx={{ py: 4 }}>
        {children}
      </Container>
    </ThemeProvider>
  );
}
