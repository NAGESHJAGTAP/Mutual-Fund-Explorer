'use client';

import { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Chip,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Menu as MenuIcon,
  TrendingUp,
  Search,
  Business,
  CategoryOutlined,
  CalculateOutlined,
  Info,
  Home,
  ExploreOutlined,
  Analytics,
  CompareArrows,
  FavoriteBorder,
  AccountBalanceOutlined,
  ShowChartOutlined,
  TableChartOutlined,
} from '@mui/icons-material';
import Link from 'next/link';

const Navbar = ({ schemeCount = 0 }) => {
  const theme = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  // Prevent hydration mismatch by checking if window is defined
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Always call useMediaQuery to maintain hook order, but only use value after client-side mount
  const isMobileQuery = useMediaQuery(theme.breakpoints.down('md'));
  const isMobile = isClient ? isMobileQuery : false;

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const menuItems = [
    {
      text: 'Home',
      icon: <Home />,
      href: '/',
      primary: true,
    },
    {
      text: 'Browse Funds',
      icon: <ExploreOutlined />,
      href: '/funds',
      primary: true,
    },
    {
      text: 'Fund Houses',
      icon: <Business />,
      href: '/funds?view=fundHouses',
    },
    {
      text: 'Categories',
      icon: <CategoryOutlined />,
      href: '/funds?view=categories',
    },
    {
      text: 'SIP Calculator',
      icon: <CalculateOutlined />,
      href: '/calculator/sip',
    },
    {
      text: 'Lumpsum Calculator',
      icon: <Analytics />,
      href: '/calculator/lumpsum',
    },
    {
      text: 'Compare Funds',
      icon: <CompareArrows />,
      href: '/compare',
    },
    {
      text: 'Portfolio Tracker',
      icon: <AccountBalanceOutlined />,
      href: '/portfolio',
    },
    {
      text: 'Watchlist',
      icon: <FavoriteBorder />,
      href: '/watchlist',
    },
    {
      text: 'Market Overview',
      icon: <ShowChartOutlined />,
      href: '/market',
    },
    {
      text: 'Returns Calculator',
      icon: <TableChartOutlined />,
      href: '/returns',
    },
    {
      text: 'About',
      icon: <Info />,
      href: '/about',
    },
  ];

  const primaryMenuItems = menuItems.filter(item => item.primary);
  const secondaryMenuItems = menuItems.filter(item => !item.primary);

  const drawer = (
    <Box sx={{ width: 280 }}>
      <Box sx={{ p: 2, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <TrendingUp />
          Mutual Fund Explorer
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.9 }}>
          Smart Investment Decisions
        </Typography>
      </Box>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              component={Link}
              href={item.href}
              onClick={toggleMobileMenu}
              sx={{
                '&:hover': {
                  backgroundColor: 'rgba(102, 126, 234, 0.08)',
                },
              }}
            >
              <ListItemIcon sx={{ color: 'primary.main' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="static"
        elevation={0}
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <Toolbar>
          {isMobile && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={toggleMobileMenu}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}

          <Box sx={{ display: 'flex', alignItems: 'center', mr: 3 }}>
            <TrendingUp sx={{ mr: 1, fontSize: 28 }} />
            <Typography
              variant="h6"
              component={Link}
              href="/"
              sx={{
                textDecoration: 'none',
                color: 'inherit',
                fontWeight: 700,
                fontSize: isMobile ? '1rem' : '1.25rem',
              }}
            >
              Mutual Fund Explorer
            </Typography>
          </Box>

          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 1, mr: 3 }}>
              {primaryMenuItems.map((item) => (
                <Button
                  key={item.text}
                  color="inherit"
                  component={Link}
                  href={item.href}
                  startIcon={item.icon}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      transform: 'translateY(-1px)',
                    },
                    transition: 'all 0.2s ease',
                  }}
                >
                  {item.text}
                </Button>
              ))}

              <Button
                color="inherit"
                onClick={handleMenuClick}
                startIcon={<MenuIcon />}
                sx={{
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    transform: 'translateY(-1px)',
                  },
                  transition: 'all 0.2s ease',
                }}
              >
                More
              </Button>
            </Box>
          )}

          <Box sx={{ flexGrow: 1 }} />

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {schemeCount > 0 && (
              <Chip
                label={`${schemeCount} Funds`}
                variant="outlined"
                sx={{
                  color: 'white',
                  borderColor: 'rgba(255,255,255,0.3)',
                  '&:hover': {
                    borderColor: 'white',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                  },
                }}
              />
            )}

            <Button
              variant="contained"
              component={Link}
              href="/calculator/sip"
              startIcon={<CalculateOutlined />}
              sx={{
                background: 'rgba(255,255,255,0.2)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.3)',
                '&:hover': {
                  background: 'rgba(255,255,255,0.3)',
                  transform: 'translateY(-1px)',
                },
                transition: 'all 0.2s ease',
                fontWeight: 600,
              }}
            >
              SIP Calculator
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Desktop Dropdown Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 200,
            background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
            border: '1px solid rgba(0,0,0,0.1)',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
          },
        }}
      >
        {secondaryMenuItems.map((item) => (
          <MenuItem
            key={item.text}
            component={Link}
            href={item.href}
            onClick={handleMenuClose}
            sx={{
              '&:hover': {
                backgroundColor: 'rgba(102, 126, 234, 0.08)',
              },
            }}
          >
            <ListItemIcon sx={{ color: 'primary.main', minWidth: 40 }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.text} />
          </MenuItem>
        ))}
      </Menu>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={mobileMenuOpen}
        onClose={toggleMobileMenu}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile
        }}
        sx={{
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: 280,
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Navbar;
