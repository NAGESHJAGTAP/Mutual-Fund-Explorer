'use client';

import React, { useState, useEffect } from 'react';
import { Typography, Box, Card, CardContent } from '@mui/material';
import LumpsumCalculator from '../../../components/LumpsumCalculator';

export default function LumpsumCalculatorPage() {
  const [navData, setNavData] = useState([]);

  useEffect(() => {
    // Mock NAV data for demonstration
    const mockNavData = [
      { date: '01-01-2023', nav: '100.00' },
      { date: '01-02-2023', nav: '105.00' },
      { date: '01-03-2023', nav: '110.00' },
      { date: '01-04-2023', nav: '115.00' },
      { date: '01-05-2023', nav: '120.00' },
      { date: '01-06-2023', nav: '125.00' },
      { date: '01-07-2023', nav: '130.00' },
      { date: '01-08-2023', nav: '135.00' },
      { date: '01-09-2023', nav: '140.00' },
      { date: '01-10-2023', nav: '145.00' },
      { date: '01-11-2023', nav: '150.00' },
      { date: '01-12-2023', nav: '155.00' },
    ];
    setNavData(mockNavData);
  }, []);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Lumpsum Calculator
      </Typography>
      <Card>
        <CardContent>
          <LumpsumCalculator navData={navData} />
        </CardContent>
      </Card>
    </Box>
  );
}
