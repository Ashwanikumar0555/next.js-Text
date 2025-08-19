'use client';
import { useParams } from 'next/navigation';
import { Typography, Box } from '@mui/material';

export default function BlogPage() {
  const { id } = useParams<{ id: string }>();
  return (
    <Box>
      <Typography variant="h4" gutterBottom>/blog/[id]</Typography>
      <Typography variant="h6">Blog Post ID: {id}</Typography>
    </Box>
  );
}
