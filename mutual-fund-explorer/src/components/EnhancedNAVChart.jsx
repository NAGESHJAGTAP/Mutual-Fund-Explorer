import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Box, Typography, useTheme, Chip } from '@mui/material';
import dayjs from 'dayjs';

const EnhancedNAVChart = ({ navData, schemeName, period = '6m' }) => {
  const theme = useTheme();

  if (!navData || navData.length === 0) {
    return (
      <Box textAlign="center" py={4}>
        <Typography color="textSecondary">
          No NAV data available for chart
        </Typography>
      </Box>
    );
  }

  // Process and optimize data for the chart
  const processChartData = () => {
    // Sort data by date (oldest first)
    const sortedData = navData.sort((a, b) =>
      dayjs(a.date, 'DD-MM-YYYY').diff(dayjs(b.date, 'DD-MM-YYYY'))
    );

    // Filter based on period
    let filteredData = sortedData;
    if (period !== 'all') {
      const days = period === '1m' ? 30 : period === '3m' ? 90 : period === '6m' ? 180 : 365;
      const cutoffDate = dayjs().subtract(days, 'days');
      filteredData = sortedData.filter(item =>
        dayjs(item.date, 'DD-MM-YYYY').isAfter(cutoffDate)
      );
    }

    // Optimize data points for performance (take every nth point for large datasets)
    const maxPoints = 100;
    const step = Math.max(1, Math.floor(filteredData.length / maxPoints));

    return filteredData
      .filter((_, index) => index % step === 0)
      .map(item => ({
        date: dayjs(item.date, 'DD-MM-YYYY').format('MMM DD'),
        fullDate: item.date,
        nav: parseFloat(item.nav),
        timestamp: dayjs(item.date, 'DD-MM-YYYY').valueOf(),
      }));
  };

  const chartData = processChartData();

  if (chartData.length === 0) {
    return (
      <Box textAlign="center" py={4}>
        <Typography color="textSecondary">
          Insufficient data for the selected period
        </Typography>
      </Box>
    );
  }

  // Calculate trend and statistics
  const navs = chartData.map(d => d.nav);
  const firstNAV = navs[0];
  const lastNAV = navs[navs.length - 1];
  const change = lastNAV - firstNAV;
  const changePercent = ((change / firstNAV) * 100);
  const minNAV = Math.min(...navs);
  const maxNAV = Math.max(...navs);

  const formatNAV = (value) => `₹${value.toFixed(2)}`;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <Box
          sx={{
            backgroundColor: theme.palette.background.paper,
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: 2,
            p: 2,
            boxShadow: theme.shadows[3],
          }}
        >
          <Typography variant="body2" fontWeight="bold" color="text.primary">
            {data.fullDate}
          </Typography>
          <Typography variant="body2" color="primary.main" fontWeight="medium">
            NAV: {formatNAV(data.nav)}
          </Typography>
        </Box>
      );
    }
    return null;
  };

  const periodLabels = {
    '1m': '1 Month',
    '3m': '3 Months',
    '6m': '6 Months',
    '1y': '1 Year',
    'all': 'All Time'
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
          NAV Trend - {schemeName}
        </Typography>
        <Chip
          label={periodLabels[period] || period}
          size="small"
          color="primary"
          variant="outlined"
        />
      </Box>

      {/* Statistics */}
      <Box display="flex" gap={3} mb={3} flexWrap="wrap">
        <Box>
          <Typography variant="body2" color="text.secondary">
            Current NAV
          </Typography>
          <Typography variant="h6" fontWeight="bold" color="primary.main">
            {formatNAV(lastNAV)}
          </Typography>
        </Box>

        <Box>
          <Typography variant="body2" color="text.secondary">
            Change
          </Typography>
          <Typography
            variant="h6"
            fontWeight="bold"
            color={change >= 0 ? 'success.main' : 'error.main'}
          >
            {change >= 0 ? '+' : ''}{formatNAV(change)} ({changePercent >= 0 ? '+' : ''}{changePercent.toFixed(2)}%)
          </Typography>
        </Box>

        <Box>
          <Typography variant="body2" color="text.secondary">
            Range
          </Typography>
          <Typography variant="body2" color="text.primary">
            {formatNAV(minNAV)} - {formatNAV(maxNAV)}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ width: '100%', height: 350 }}>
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
              <linearGradient id="colorNav" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={change >= 0 ? theme.palette.success.main : theme.palette.error.main} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={change >= 0 ? theme.palette.success.main : theme.palette.error.main} stopOpacity={0}/>
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke={theme.palette.divider}
              opacity={0.3}
            />

            <XAxis
              dataKey="date"
              stroke={theme.palette.text.secondary}
              fontSize={13}
              angle={-40}
              textAnchor="end"
              height={80}
              interval="preserveStartEnd"
              tick={{ fill: theme.palette.text.secondary }}
            />

            <YAxis
              stroke={theme.palette.text.secondary}
              fontSize={13}
              domain={['dataMin - 5', 'dataMax + 5']}
              tickFormatter={formatNAV}
              tick={{ fill: theme.palette.text.secondary }}
            />

            <Tooltip content={<CustomTooltip />} />

            {/* Reference line at start */}
            <ReferenceLine
              y={firstNAV}
              stroke={theme.palette.text.secondary}
              strokeDasharray="2 2"
              label={{
                value: `Start: ${formatNAV(firstNAV)}`,
                position: "topLeft",
                fill: theme.palette.text.secondary,
                fontSize: 11
              }}
            />

            <Area
              type="monotone"
              dataKey="nav"
              stroke={change >= 0 ? theme.palette.success.main : theme.palette.error.main}
              fillOpacity={1}
              fill="url(#colorNav)"
              activeDot={{
                r: 6,
                fill: change >= 0 ? theme.palette.success.main : theme.palette.error.main,
                stroke: theme.palette.background.paper,
                strokeWidth: 2,
              }}
              connectNulls={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Box>

      <Box mt={2} display="flex" justifyContent="center">
        <Typography variant="caption" color="text.secondary">
          Data points: {chartData.length} | Period: {periodLabels[period]}
        </Typography>
      </Box>
    </Box>
  );
};

export default EnhancedNAVChart;
