'use client';

import React from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  Paper,
  Divider,
  Avatar,
} from '@mui/material';
import {
  TrendingUp,
  Calculate,
  AccountBalanceWallet,
  Search,
  Assessment,
  Compare,
  ShowChart,
  PieChart,
} from '@mui/icons-material';
import Link from 'next/link';

export default function HomePage() {
  const features = [
    {
      icon: <Search sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Explore Funds',
      description: 'Browse thousands of mutual funds by categories, fund houses, and performance metrics.',
      link: '/funds',
      color: 'primary',
    },
    {
      icon: <Calculate sx={{ fontSize: 40, color: 'secondary.main' }} />,
      title: 'SIP Calculator',
      description: 'Calculate potential returns from Systematic Investment Plans with detailed projections.',
      link: '/calculator/sip',
      color: 'secondary',
    },
    {
      icon: <TrendingUp sx={{ fontSize: 40, color: 'success.main' }} />,
      title: 'Lumpsum Calculator',
      description: 'Estimate returns from one-time investments with compound interest calculations.',
      link: '/calculator/lumpsum',
      color: 'success',
    },
    {
      icon: <Compare sx={{ fontSize: 40, color: 'info.main' }} />,
      title: 'Compare Funds',
      description: 'Compare multiple mutual funds side-by-side to make informed investment decisions.',
      link: '/compare',
      color: 'info',
    },
    {
      icon: <AccountBalanceWallet sx={{ fontSize: 40, color: 'warning.main' }} />,
      title: 'Portfolio Tracker',
      description: 'Track your investments, monitor performance, and manage your mutual fund portfolio.',
      link: '/portfolio',
      color: 'warning',
    },
    {
      icon: <Assessment sx={{ fontSize: 40, color: 'error.main' }} />,
      title: 'Returns Analysis',
      description: 'Analyze historical returns, risk metrics, and performance trends of mutual funds.',
      link: '/returns',
      color: 'error',
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '4rem' },
              fontWeight: 700,
              mb: 2,
              background: 'linear-gradient(45deg, #ffffff 30%, #f8fafc 90%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Mutual Fund Explorer
          </Typography>
          <Typography
            variant="h5"
            sx={{
              mb: 4,
              fontWeight: 400,
              opacity: 0.9,
              maxWidth: 600,
              mx: 'auto',
            }}
          >
            Discover, analyze, and invest in mutual funds with powerful tools and real-time data
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/funds" passHref>
              <Button
                variant="contained"
                size="large"
                sx={{
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.3)',
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.3)',
                  },
                }}
                startIcon={<Search />}
              >
                Browse Funds
              </Button>
            </Link>
            <Link href="/calculator/sip" passHref>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  color: 'white',
                  borderColor: 'rgba(255,255,255,0.5)',
                  '&:hover': {
                    borderColor: 'white',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                  },
                }}
                startIcon={<Calculate />}
              >
                SIP Calculator
              </Button>
            </Link>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box textAlign="center" mb={6}>
          <Typography variant="h2" gutterBottom>
            Powerful Investment Tools
          </Typography>
          <Typography variant="h6" color="textSecondary" sx={{ maxWidth: 600, mx: 'auto' }}>
            Everything you need to research, analyze, and manage your mutual fund investments
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1, textAlign: 'center', pt: 4 }}>
                  <Box mb={2}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h5" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {feature.description}
                  </Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: 'center', pb: 3 }}>
                  <Link href={feature.link} passHref>
                    <Button
                      variant="contained"
                      color={feature.color}
                      size="small"
                    >
                      Get Started
                    </Button>
                  </Link>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Stats Section */}
      <Box sx={{ backgroundColor: 'grey.50', py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} textAlign="center">
            <Grid item xs={12} md={3}>
              <Typography variant="h3" color="primary" fontWeight="bold">
                10,000+
              </Typography>
              <Typography variant="h6" color="textSecondary">
                Mutual Funds
              </Typography>
            </Grid>
            <Grid item xs={12} md={3}>
              <Typography variant="h3" color="secondary" fontWeight="bold">
                Real-time
              </Typography>
              <Typography variant="h6" color="textSecondary">
                NAV Updates
              </Typography>
            </Grid>
            <Grid item xs={12} md={3}>
              <Typography variant="h3" color="success" fontWeight="bold">
                Advanced
              </Typography>
              <Typography variant="h6" color="textSecondary">
                Calculators
              </Typography>
            </Grid>
            <Grid item xs={12} md={3}>
              <Typography variant="h3" color="info" fontWeight="bold">
                Free
              </Typography>
              <Typography variant="h6" color="textSecondary">
                Forever
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: 8 }}>
        <Container maxWidth="md" textAlign="center">
          <Typography variant="h3" gutterBottom>
            Ready to Start Investing?
          </Typography>
          <Typography variant="h6" color="textSecondary" mb={4}>
            Join thousands of investors who use Mutual Fund Explorer to make informed decisions
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/funds" passHref>
              <Button
                variant="contained"
                size="large"
                startIcon={<TrendingUp />}
              >
                Explore Funds Now
              </Button>
            </Link>
            <Link href="/calculator/sip" passHref>
              <Button
                variant="outlined"
                size="large"
                startIcon={<ShowChart />}
              >
                Try Calculator
              </Button>
            </Link>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
