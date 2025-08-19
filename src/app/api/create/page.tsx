'use client';
import { useEffect, useState } from 'react';
import { Box, Typography, Chip } from '@mui/material';
import PrettyJson from '@/components/PrettyJson';

export default function CreatePostPage() {
  const [responseData, setResponseData] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'Hello', body: 'Next.js API test', userId: 1 }),
      });
      const data = await res.json();
      setResponseData(data);
    })();
  }, []);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>/api/create</Typography>
      <Chip label="POST Request" sx={{ mb: 2 }} />
      <PrettyJson data={responseData} />
    </Box>
  );
}
