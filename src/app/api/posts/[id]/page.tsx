'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Box, Typography, Chip } from '@mui/material';
import PrettyJson from '@/components/PrettyJson';

export default function GetPostByIdPage() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, { cache: 'no-store' });
      const data = await res.json();
      setPost(data);
    })();
  }, [id]);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>/api/posts/{id}</Typography>
      <Chip label="GET Request (Dynamic)" sx={{ mb: 2 }} />
      <Typography variant="h6" gutterBottom>{post?.title}</Typography>
      <Typography variant="body1" gutterBottom>{post?.body}</Typography>
      <PrettyJson data={post} />
    </Box>
  );
}
