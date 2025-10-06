'use client';

import React, { useState } from 'react';
import { Typography, Box, TextField, Button, Grid, Card, CardContent, Divider } from '@mui/material';
import SIPGrowthChart from '../../../components/SIPGrowthChart';

export default function SIPCalculatorPage() {
  const [amount, setAmount] = useState(5000);
  const [period, setPeriod] = useState(12);
  const [rate, setRate] = useState(12);
  const [sipResult, setSipResult] = useState(null);

  const calculateSIP = () => {
    // SIP calculation
    const monthlyRate = rate / 100 / 12;
    const totalMonths = period;
    const futureValue = amount * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate);
    const totalInvested = amount * totalMonths;
    const gains = futureValue - totalInvested;

    setSipResult({
      summary: { endNav: futureValue / totalMonths },
      investmentSample: Array.from({ length: totalMonths }, (_, i) => ({
        date: `2023-${String(i + 1).padStart(2, '0')}-01`,
        amount: amount,
        units: amount / 100,
        status: 'invested',
      })),
      totalInvested,
      futureValue,
      gains,
    });
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        SIP Calculator
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                SIP Parameters
              </Typography>
              <TextField
                label="Monthly Investment (₹)"
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Investment Period (Months)"
                type="number"
                value={period}
                onChange={(e) => setPeriod(Number(e.target.value))}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Expected Return Rate (%)"
                type="number"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                fullWidth
                margin="normal"
              />
              <Button variant="contained" onClick={calculateSIP} fullWidth sx={{ mt: 2 }}>
                Calculate SIP
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          {sipResult && (
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  SIP Results
                </Typography>
                <Typography>Total Invested: ₹{sipResult.totalInvested.toLocaleString()}</Typography>
                <Typography>Future Value: ₹{sipResult.futureValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}</Typography>
                <Typography>Gains: ₹{sipResult.gains.toLocaleString(undefined, { maximumFractionDigits: 2 })}</Typography>
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>
      {sipResult && (
        <>
          <Divider sx={{ my: 4 }} />
          <SIPGrowthChart sipResult={sipResult} schemeName="SIP Investment" />
        </>
      )}
    </Box>
  );
}
