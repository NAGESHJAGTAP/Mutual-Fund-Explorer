'use client';

import React, { useState } from 'react';
import { Typography, Box, TextField, Button, Card, CardContent, Grid } from '@mui/material';

export default function ReturnsCalculatorPage() {
  const [initialInvestment, setInitialInvestment] = useState(10000);
  const [monthlyContribution, setMonthlyContribution] = useState(1000);
  const [years, setYears] = useState(10);
  const [annualReturn, setAnnualReturn] = useState(12);
  const [result, setResult] = useState(null);

  const calculateReturns = () => {
    const principal = initialInvestment;
    const monthlyRate = annualReturn / 100 / 12;
    const months = years * 12;
    const futureValue = principal * Math.pow(1 + monthlyRate, months) +
                        monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
    const totalInvested = principal + monthlyContribution * months;
    const totalReturns = futureValue - totalInvested;
    const returnsPercentage = (totalReturns / totalInvested) * 100;

    setResult({
      futureValue: futureValue.toFixed(2),
      totalInvested: totalInvested.toFixed(2),
      totalReturns: totalReturns.toFixed(2),
      returnsPercentage: returnsPercentage.toFixed(2),
    });
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Returns Calculator
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Investment Parameters
              </Typography>
              <TextField
                label="Initial Investment (₹)"
                type="number"
                value={initialInvestment}
                onChange={(e) => setInitialInvestment(Number(e.target.value))}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Monthly Contribution (₹)"
                type="number"
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Investment Period (Years)"
                type="number"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Expected Annual Return (%)"
                type="number"
                value={annualReturn}
                onChange={(e) => setAnnualReturn(Number(e.target.value))}
                fullWidth
                margin="normal"
              />
              <Button variant="contained" onClick={calculateReturns} fullWidth sx={{ mt: 2 }}>
                Calculate Returns
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          {result && (
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Calculation Results
                </Typography>
                <Typography>Future Value: ₹{result.futureValue}</Typography>
                <Typography>Total Invested: ₹{result.totalInvested}</Typography>
                <Typography>Total Returns: ₹{result.totalReturns}</Typography>
                <Typography>Returns Percentage: {result.returnsPercentage}%</Typography>
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
