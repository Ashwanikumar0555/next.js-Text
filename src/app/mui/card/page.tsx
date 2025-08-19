'use client';
import { Box, Typography, Card, CardContent, CardActions, Button } from '@mui/material';

export default function MuiCardPage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>/mui/card</Typography>
      <Card>
        <CardContent>
          <Typography variant="h6">Material UI Card</Typography>
          <Typography variant="body2" color="text.secondary">
            This is a simple card example.
          </Typography>
        </CardContent>
        <CardActions>
          <Button size="small">Action</Button>
        </CardActions>
      </Card>
    </Box>
  );
}
