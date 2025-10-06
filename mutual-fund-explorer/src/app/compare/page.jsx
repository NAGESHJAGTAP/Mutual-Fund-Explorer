'use client';

import React, { useState } from 'react';
import { Typography, Box, TextField, Button, Grid, Card, CardContent, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const mockFunds = [
  { name: 'Fund A', nav: 150, returns1y: 12.5, returns3y: 8.2, risk: 'Medium' },
  { name: 'Fund B', nav: 200, returns1y: 10.3, returns3y: 9.5, risk: 'Low' },
  { name: 'Fund C', nav: 180, returns1y: 15.7, returns3y: 7.8, risk: 'High' },
];

export default function CompareFundsPage() {
  const [fund1, setFund1] = useState('');
  const [fund2, setFund2] = useState('');
  const [comparison, setComparison] = useState(null);

  const compareFunds = () => {
    const f1 = mockFunds.find(f => f.name.toLowerCase() === fund1.toLowerCase());
    const f2 = mockFunds.find(f => f.name.toLowerCase() === fund2.toLowerCase());
    if (f1 && f2) {
      setComparison([f1, f2]);
    } else {
      setComparison(null);
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Compare Funds
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Select Funds to Compare
              </Typography>
              <TextField
                label="Fund 1"
                value={fund1}
                onChange={(e) => setFund1(e.target.value)}
                fullWidth
                margin="normal"
                placeholder="e.g., Fund A"
              />
              <TextField
                label="Fund 2"
                value={fund2}
                onChange={(e) => setFund2(e.target.value)}
                fullWidth
                margin="normal"
                placeholder="e.g., Fund B"
              />
              <Button variant="contained" onClick={compareFunds} fullWidth sx={{ mt: 2 }}>
                Compare
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Available Funds
              </Typography>
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Fund Name</TableCell>
                      <TableCell>NAV</TableCell>
                      <TableCell>1Y Return</TableCell>
                      <TableCell>Risk</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {mockFunds.map((fund) => (
                      <TableRow key={fund.name}>
                        <TableCell>{fund.name}</TableCell>
                        <TableCell>₹{fund.nav}</TableCell>
                        <TableCell>{fund.returns1y}%</TableCell>
                        <TableCell>{fund.risk}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      {comparison && (
        <Card sx={{ mt: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Comparison Results
            </Typography>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Metric</TableCell>
                    <TableCell>{comparison[0].name}</TableCell>
                    <TableCell>{comparison[1].name}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>NAV</TableCell>
                    <TableCell>₹{comparison[0].nav}</TableCell>
                    <TableCell>₹{comparison[1].nav}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>1 Year Return</TableCell>
                    <TableCell>{comparison[0].returns1y}%</TableCell>
                    <TableCell>{comparison[1].returns1y}%</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>3 Year Return</TableCell>
                    <TableCell>{comparison[0].returns3y}%</TableCell>
                    <TableCell>{comparison[1].returns3y}%</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Risk Level</TableCell>
                    <TableCell>{comparison[0].risk}</TableCell>
                    <TableCell>{comparison[1].risk}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}
