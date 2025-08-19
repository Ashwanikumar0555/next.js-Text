'use client';
import { useParams } from 'next/navigation';
import { Typography, Box } from '@mui/material';

export default function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  return (
    <Box>
      <Typography variant="h4" gutterBottom>/profile/[username]</Typography>
      <Typography variant="h6">Profile Page: {username}</Typography>
    </Box>
  );
}
