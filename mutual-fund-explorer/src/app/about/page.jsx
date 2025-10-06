'use client';

import React from 'react';
import { Typography, Box, Card, CardContent, Grid, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CalculateOutlinedIcon from '@mui/icons-material/CalculateOutlined';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import WatchLaterIcon from '@mui/icons-material/WatchLater';

export default function AboutPage() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        About Mutual Fund Explorer
      </Typography>
      <Typography variant="body1" paragraph>
        Mutual Fund Explorer is a comprehensive platform designed to help investors make informed decisions about their mutual fund investments. Our tools provide detailed analysis, comparisons, and calculators to support your investment journey.
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Features
              </Typography>
              <List>
                <ListItem>
                  <ListItemIcon>
                    <TrendingUpIcon />
                  </ListItemIcon>
                  <ListItemText primary="Real-time market data and NAV tracking" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CalculateOutlinedIcon />
                  </ListItemIcon>
                  <ListItemText primary="Advanced SIP and Lumpsum calculators" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CompareArrowsIcon />
                  </ListItemIcon>
                  <ListItemText primary="Fund comparison tools" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <WatchLaterIcon />
                  </ListItemIcon>
                  <ListItemText primary="Personalized watchlist and portfolio tracking" />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Our Mission
              </Typography>
              <Typography variant="body2" paragraph>
                To democratize access to mutual fund information and empower investors with the tools they need to make confident investment decisions. We believe that informed investors build stronger portfolios.
              </Typography>
              <Typography variant="h6" gutterBottom>
                Contact Us
              </Typography>
              <Typography variant="body2">
                For support or feedback, please reach out to our team at support@mutualfundexplorer.com
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
