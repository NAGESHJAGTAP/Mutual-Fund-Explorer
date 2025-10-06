'use client';

import React, { useState } from 'react';
import { Typography, Box, TextField, Button, List, ListItem, ListItemText, IconButton, Card, CardContent } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

const mockFunds = [
  { id: 1, name: 'Fund A', nav: 150, change: 2.5 },
  { id: 2, name: 'Fund B', nav: 200, change: -1.2 },
  { id: 3, name: 'Fund C', nav: 180, change: 3.1 },
];

export default function WatchlistPage() {
  const [watchlist, setWatchlist] = useState(mockFunds);
  const [newFund, setNewFund] = useState('');

  const addToWatchlist = () => {
    if (newFund.trim()) {
      const fund = { id: Date.now(), name: newFund, nav: Math.floor(Math.random() * 200) + 100, change: (Math.random() - 0.5) * 10 };
      setWatchlist([...watchlist, fund]);
      setNewFund('');
    }
  };

  const removeFromWatchlist = (id) => {
    setWatchlist(watchlist.filter(item => item.id !== id));
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Watchlist
      </Typography>
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Add Fund to Watchlist
          </Typography>
          <Box display="flex" gap={2}>
            <TextField
              label="Fund Name"
              value={newFund}
              onChange={(e) => setNewFund(e.target.value)}
              fullWidth
            />
            <Button variant="contained" onClick={addToWatchlist} startIcon={<AddIcon />}>
              Add
            </Button>
          </Box>
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Your Watchlist
          </Typography>
          <List>
            {watchlist.map((fund) => (
              <ListItem key={fund.id} secondaryAction={
                <IconButton edge="end" onClick={() => removeFromWatchlist(fund.id)}>
                  <DeleteIcon />
                </IconButton>
              }>
                <ListItemText
                  primary={fund.name}
                  secondary={`NAV: ₹${fund.nav} | Change: ${fund.change.toFixed(2)}%`}
                />
              </ListItem>
            ))}
          </List>
          {watchlist.length === 0 && (
            <Typography>No funds in watchlist yet.</Typography>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
