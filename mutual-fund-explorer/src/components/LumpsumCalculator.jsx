
import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Divider, Alert } from '@mui/material';
import dayjs from 'dayjs';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
dayjs.extend(isSameOrBefore);

function findClosestNAV(navData, date) {
  // Find the NAV entry closest to the given date (on or before)
  const target = dayjs(date, 'DD/MM/YY');
  let closest = null;
  for (let i = navData.length - 1; i >= 0; i--) {
    const navDate = dayjs(navData[i].date, 'DD-MM-YYYY');
    if (navDate.isSameOrBefore(target)) {
      closest = navData[i];
      break;
    }
  }
  return closest;
}

export default function LumpsumCalculator({ navData }) {
  const [amount, setAmount] = useState(10000);
  const [date, setDate] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    setResult(null);
    if (!amount || amount <= 0) {
      setError('Please enter a valid investment amount.');
      return;
    }
    if (!date) {
      setError('Please enter a valid investment date.');
      return;
    }
    const startNav = findClosestNAV(navData, date);
    const endNav = navData[0]; // latest NAV
    if (!startNav || !endNav) {
      setError('Insufficient NAV data for calculation.');
      return;
    }
    const units = amount / parseFloat(startNav.nav);
    const currentValue = units * parseFloat(endNav.nav);
    const gain = currentValue - amount;
    const absReturn = ((currentValue - amount) / amount) * 100;
    const start = dayjs(startNav.date, 'DD-MM-YYYY');
    const end = dayjs(endNav.date, 'DD-MM-YYYY');
    const years = end.diff(start, 'day') / 365.25;
    const annReturn = years > 0 ? (Math.pow(currentValue / amount, 1 / years) - 1) * 100 : 0;
    setResult({
      amount,
      startDate: startNav.date,
      endDate: endNav.date,
      startNav: parseFloat(startNav.nav),
      endNav: parseFloat(endNav.nav),
      units,
      currentValue,
      gain,
      absReturn,
      annReturn,
      years: years.toFixed(2),
    });
  };

  return (
    <Box
      sx={{
        p: 3,
        borderRadius: 3,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(248,250,252,0.9) 100%)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        border: '1px solid rgba(255,255,255,0.2)',
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
          transform: 'translateY(-2px)',
        },
      }}
    >
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: 'primary.main', mb: 3 }}>
        Lumpsum Calculator
      </Typography>
      <Box display="flex" gap={2} mb={3} flexWrap="wrap">
        <TextField
          label="Investment Amount (₹)"
          type="number"
          value={amount}
          onChange={e => setAmount(Number(e.target.value))}
          inputProps={{ min: 1000, step: 1000 }}
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'rgba(255,255,255,0.8)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.9)',
              },
              '&.Mui-focused': {
                backgroundColor: 'white',
              },
            },
          }}
        />
        <TextField
          label="Investment Date (dd/mm/yy)"
          placeholder="dd/mm/yy"
          value={date}
          onChange={e => setDate(e.target.value)}
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'rgba(255,255,255,0.8)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.9)',
              },
              '&.Mui-focused': {
                backgroundColor: 'white',
              },
            },
          }}
        />
        <Button
          variant="contained"
          onClick={handleCalculate}
          sx={{
            background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
            },
            px: 4,
            py: 1.5,
            fontWeight: 600,
          }}
        >
          Calculate
        </Button>
      </Box>
      {error && (
        <Alert
          severity="error"
          sx={{
            mb: 2,
            borderRadius: 2,
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            color: 'error.main',
          }}
        >
          {error}
        </Alert>
      )}
      {result && (
        <Box>
          <Divider sx={{ mb: 3, borderColor: 'rgba(139, 92, 246, 0.3)' }} />
          <Typography variant="h6" gutterBottom sx={{ color: 'success.main', fontWeight: 600 }}>
            Investment Result
          </Typography>
          <Box sx={{ display: 'grid', gap: 2 }}>
            <Box sx={{ p: 2, borderRadius: 2, backgroundColor: 'rgba(139, 92, 246, 0.05)', border: '1px solid rgba(139, 92, 246, 0.1)' }}>
              <Typography variant="body2" color="text.secondary">Invested Amount</Typography>
              <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 'bold' }}>
                ₹{result.amount.toLocaleString()}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                on {result.startDate} (NAV: ₹{result.startNav})
              </Typography>
            </Box>
            <Box sx={{ p: 2, borderRadius: 2, backgroundColor: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.1)' }}>
              <Typography variant="body2" color="text.secondary">Current Value</Typography>
              <Typography variant="h6" sx={{ color: 'success.main', fontWeight: 'bold' }}>
                ₹{result.currentValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                NAV: ₹{result.endNav} as of {result.endDate}
              </Typography>
            </Box>
            <Box sx={{ p: 2, borderRadius: 2, backgroundColor: result.gain >= 0 ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)', border: `1px solid ${result.gain >= 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)'}` }}>
              <Typography variant="body2" color="text.secondary">Gain/Loss</Typography>
              <Typography variant="h6" sx={{ color: result.gain >= 0 ? 'success.main' : 'error.main', fontWeight: 'bold' }}>
                {result.gain >= 0 ? '+' : ''}₹{result.gain.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Box sx={{ flex: 1, p: 2, borderRadius: 2, backgroundColor: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.1)' }}>
                <Typography variant="body2" color="text.secondary">Absolute Return</Typography>
                <Typography variant="h6" sx={{ color: 'info.main', fontWeight: 'bold' }}>
                  {result.absReturn.toFixed(2)}%
                </Typography>
              </Box>
              <Box sx={{ flex: 1, p: 2, borderRadius: 2, backgroundColor: 'rgba(245, 158, 11, 0.05)', border: '1px solid rgba(245, 158, 11, 0.1)' }}>
                <Typography variant="body2" color="text.secondary">Annualized Return</Typography>
                <Typography variant="h6" sx={{ color: 'warning.main', fontWeight: 'bold' }}>
                  {result.annReturn.toFixed(2)}%
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  over {result.years} years
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
}
