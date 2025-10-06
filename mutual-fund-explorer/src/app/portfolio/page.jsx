'use client';

import React, { useState } from 'react';
import { Typography, Box, Button, Grid, Card, CardContent, List, ListItem, ListItemText, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const mockPortfolio = [
  { id: 1, name: 'Fund A', invested: 50000, currentValue: 55000, returns: 10 },
  { id: 2, name: 'Fund B', invested: 30000, currentValue: 31500, returns: 5 },
];

export default function PortfolioTrackerPage() {
  const [portfolio, setPortfolio] = useState(mockPortfolio);

  const removeFromPortfolio = (id) => {
    setPortfolio(portfolio.filter(item => item.id !== id));
  };

  const totalInvested = portfolio.reduce((sum, item) => sum + item.invested, 0);
  const totalValue = portfolio.reduce((sum, item) => sum + item.currentValue, 0);
  const totalReturns = ((totalValue - totalInvested) / totalInvested) * 100;

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Portfolio Tracker
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Total Invested</Typography>
              <Typography variant="h4">₹{totalInvested.toLocaleString()}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Current Value</Typography>
              <Typography variant="h4">₹{totalValue.toLocaleString()}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Total Returns</Typography>
              <Typography variant="h4" color={totalReturns >= 0 ? 'success.main' : 'error.main'}>
                {totalReturns.toFixed(2)}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Your Investments
          </Typography>
          <List>
            {portfolio.map((item) => (
              <ListItem key={item.id} secondaryAction={
                <IconButton edge="end" onClick={() => removeFromPortfolio(item.id)}>
                  <DeleteIcon />
                </IconButton>
              }>
                <ListItemText
                  primary={item.name}
                  secondary={`Invested: ₹${item.invested.toLocaleString()} | Current: ₹${item.currentValue.toLocaleString()} | Returns: ${item.returns}%`}
                />
              </ListItem>
            ))}
          </List>
          {portfolio.length === 0 && (
            <Typography>No investments in portfolio yet.</Typography>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
