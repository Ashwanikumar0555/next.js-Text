'use client';
import { Box } from '@mui/material';

export default function PrettyJson({ data }: { data: unknown }) {
  return (
    <Box
      component="pre"
      sx={{
        p: 2,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        overflow: 'auto',
      }}
    >
      {JSON.stringify(data, null, 2)}
    </Box>
  );
}
