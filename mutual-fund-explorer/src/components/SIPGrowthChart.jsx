import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Box, Typography, useTheme } from '@mui/material';
import dayjs from 'dayjs';

const SIPGrowthChart = ({ sipResult, schemeName }) => {
  const theme = useTheme();

  if (!sipResult || !sipResult.investmentSample) {
    return null;
  }

  // Generate cumulative data points for the chart
  const generateChartData = () => {
    const data = [];
    let cumulativeInvested = 0;
    let cumulativeUnits = 0;
    const endNav = sipResult.summary?.endNav || 0;

    // Sort investment log by date
    const sortedInvestments = sipResult.investmentSample
      .filter(inv => inv.status === 'invested')
      .sort((a, b) => dayjs(a.date, 'DD-MM-YYYY').diff(dayjs(b.date, 'DD-MM-YYYY')));

    sortedInvestments.forEach((investment, index) => {
      cumulativeInvested += investment.amount;
      cumulativeUnits += investment.units;

      const currentValue = cumulativeUnits * endNav;
      const date = dayjs(investment.date, 'DD-MM-YYYY');

      data.push({
        date: date.format('MMM YY'),
        fullDate: date.format('DD/MM/YYYY'),
        invested: Math.round(cumulativeInvested),
        value: Math.round(currentValue),
        month: index + 1,
      });
    });

    return data;
  };

  const chartData = generateChartData();

  if (chartData.length === 0) {
    return (
      <Box textAlign="center" py={4}>
        <Typography color="textSecondary">
          Insufficient data to generate growth chart
        </Typography>
      </Box>
    );
  }

  const formatCurrency = (value) => {
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)}L`;
    } else if (value >= 1000) {
      return `₹${(value / 1000).toFixed(1)}K`;
    }
    return `₹${value}`;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <Box
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            border: '1px solid #e5e7eb',
            borderRadius: 2,
            p: 2,
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          }}
        >
          <Typography variant="body2" fontWeight="bold" color="text.primary">
            {data.fullDate}
          </Typography>
          <Typography variant="body2" color="primary.main">
            Invested: {formatCurrency(data.invested)}
          </Typography>
          <Typography variant="body2" color="success.main">
            Current Value: {formatCurrency(data.value)}
          </Typography>
          <Typography variant="body2" color={data.value > data.invested ? 'success.main' : 'error.main'}>
            Gain: {formatCurrency(data.value - data.invested)}
          </Typography>
        </Box>
      );
    }
    return null;
  };

  const maxValue = Math.max(...chartData.map(d => Math.max(d.invested, d.value)));
  const yAxisMax = Math.ceil(maxValue * 1.1 / 1000) * 1000; // Round up to nearest 1000

  return (
    <Box>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: 'text.primary' }}>
        SIP Investment Growth - {schemeName}
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2}>
        Track how your investments grow over time
      </Typography>

      <Box sx={{ width: '100%', height: 400 }}>
        <ResponsiveContainer>
          <AreaChart
            data={chartData}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 60,
            }}
          >
            <defs>
              <linearGradient id="investedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="valueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={theme.palette.success.main} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={theme.palette.success.main} stopOpacity={0.1}/>
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e5e7eb"
              opacity={0.5}
            />

            <XAxis
              dataKey="date"
              stroke="#6b7280"
              fontSize={12}
              angle={-45}
              textAnchor="end"
              height={80}
              interval="preserveStartEnd"
            />

            <YAxis
              stroke="#6b7280"
              fontSize={12}
              domain={[0, yAxisMax]}
              tickFormatter={formatCurrency}
            />

            <Tooltip content={<CustomTooltip />} />

            {/* Reference line at break-even */}
            <ReferenceLine
              y={chartData[chartData.length - 1]?.invested}
              stroke="#6b7280"
              strokeDasharray="5 5"
              label={{
                value: "Total Invested",
                position: "topRight",
                fill: "#6b7280",
                fontSize: 12
              }}
            />

            <Area
              type="monotone"
              dataKey="invested"
              stackId="1"
              stroke={theme.palette.primary.main}
              fill="url(#investedGradient)"
              strokeWidth={2}
              name="Amount Invested"
            />

            <Area
              type="monotone"
              dataKey="value"
              stackId="2"
              stroke={theme.palette.success.main}
              fill="url(#valueGradient)"
              strokeWidth={2}
              name="Current Value"
            />
          </AreaChart>
        </ResponsiveContainer>
      </Box>

      <Box mt={2} display="flex" justifyContent="center" gap={4}>
        <Box display="flex" alignItems="center" gap={1}>
          <Box
            sx={{
              width: 12,
              height: 12,
              backgroundColor: theme.palette.primary.main,
              borderRadius: 1,
            }}
          />
          <Typography variant="body2" color="text.secondary">
            Amount Invested
          </Typography>
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <Box
            sx={{
              width: 12,
              height: 12,
              backgroundColor: theme.palette.success.main,
              borderRadius: 1,
            }}
          />
          <Typography variant="body2" color="text.secondary">
            Current Value
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default SIPGrowthChart;
