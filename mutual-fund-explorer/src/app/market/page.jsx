'use client';

import React, { useEffect, useState } from 'react';
import { Typography, Box, CircularProgress, Alert, Grid, Card, CardContent } from '@mui/material';

export default function MarketOverviewPage() {
  const [marketData, setMarketData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Mock data loading for development/testing
    setLoading(true);
    setError(null);
    setTimeout(() => {
      const mockMarketData = {
        indices: [
          { symbol: 'NIFTY 50', name: 'Nifty 50', price: 17500, change: 120, changePercent: 0.69 },
          { symbol: 'SENSEX', name: 'Sensex', price: 59000, change: -150, changePercent: -0.25 },
          { symbol: 'NIFTY BANK', name: 'Nifty Bank', price: 41000, change: 200, changePercent: 0.49 },
        ],
      };
      setMarketData(mockMarketData);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography>Loading market data...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Market Overview
      </Typography>
      {marketData ? (
        <Grid container spacing={3}>
          {marketData.indices.map((index) => (
            <Grid item xs={12} sm={6} md={4} key={index.symbol}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{index.name} ({index.symbol})</Typography>
                  <Typography>Price: ₹{index.price}</Typography>
                  <Typography>Change: {index.change} ({index.changePercent}%)</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography>No market data available.</Typography>
      )}
    </Box>
  );
}
