'use client';
import { useEffect, useState } from 'react';
import { Box, Typography, Chip, List, ListItem, ListItemText } from '@mui/material';
import PrettyJson from '@/components/PrettyJson';

export default function GetPostsPage() {
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts', { cache: 'no-store' });
      const data = await res.json();
      setPosts(data.slice(0, 5));
    })();
  }, []);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>/api/posts</Typography>
      <Chip label="GET Request" sx={{ mb: 2 }} />
      <Typography variant="h6" gutterBottom>First 5 Posts</Typography>
      <List>
        {posts.map((p) => (
          <ListItem key={p.id} alignItems="flex-start">
            <ListItemText primary={p.title} secondary={p.body} />
          </ListItem>
        ))}
      </List>
      <Typography variant="subtitle1" sx={{ mt: 3 }}>JSON:</Typography>
      <PrettyJson data={posts} />
    </Box>
  );
}
