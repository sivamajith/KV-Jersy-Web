import React, { useState } from 'react';
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ViewAgendaIcon from '@mui/icons-material/ViewAgenda';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import LogoutIcon from '@mui/icons-material/Logout';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import clubLogo from '../assets/club-logo.jpg';
import { useJersey } from '../context/JerseyContext';

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { isAuthenticated, logout, orders } = useJersey();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setDrawerOpen(false);
    navigate('/');
  };

  const navItems = [
    ...(isAuthenticated
      ? [
          {
            label: `Jersey Cards (${orders.length})`,
            path: '/orders',
            icon: <ViewAgendaIcon fontSize="small" />,
          },
        ]
      : [
          {
            label: 'Admin Login',
            path: '/login',
            icon: <LockOpenIcon fontSize="small" />,
          },
        ]),
  ];

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background:
            'linear-gradient(90deg, rgba(13, 5, 26, 0.94) 0%, rgba(33, 15, 64, 0.92) 55%, rgba(226, 185, 75, 0.14) 100%)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(226, 185, 75, 0.35)',
          boxShadow: '0 8px 32px rgba(5, 2, 12, 0.45)',
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 64, sm: 72, md: 78 },
              justifyContent: 'space-between',
              gap: 1.5,
            }}
          >
            {/* Brand Logo + Club Name */}
            <Box
              component={RouterLink}
              to="/"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: { xs: 1.25, sm: 1.75, md: 2 },
                textDecoration: 'none',
                color: 'inherit',
                minWidth: 0,
              }}
            >
              <Avatar
                src={clubLogo}
                alt="Citizen Sports Club KV Logo"
                sx={{
                  width: { xs: 40, sm: 46, md: 50 },
                  height: { xs: 40, sm: 46, md: 50 },
                  flexShrink: 0,
                  border: '2px solid #E2B94B',
                  boxShadow: '0 0 22px rgba(226, 185, 75, 0.48)',
                }}
              />
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="h6"
                  noWrap
                  sx={{
                    fontFamily: '"Cinzel", "Outfit", serif',
                    fontSize: { xs: '0.92rem', sm: '1.12rem', md: '1.26rem', lg: '1.34rem' },
                    fontWeight: 800,
                    lineHeight: 1.15,
                    letterSpacing: '0.02em',
                    background: 'linear-gradient(90deg, #FAF7F0 0%, #FAEAAC 58%, #E2B94B 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Citizen Sports Club KV
                </Typography>
                <Typography
                  variant="caption"
                  noWrap
                  sx={{
                    display: 'block',
                    color: 'primary.light',
                    fontWeight: 700,
                    letterSpacing: { xs: '0.08em', sm: '0.14em' },
                    fontSize: { xs: '0.58rem', sm: '0.66rem', md: '0.7rem' },
                  }}
                >
                  ROYAL OFFICIAL JERSEY PORTAL
                </Typography>
              </Box>
            </Box>

            {/* Desktop Navigation (md and lg) */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1.25, flexShrink: 0 }}>
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Button
                    key={item.label}
                    component={RouterLink}
                    to={item.path}
                    startIcon={item.icon}
                    variant={isActive ? 'contained' : 'text'}
                    color={isActive ? 'primary' : 'inherit'}
                    sx={{
                      px: 2.2,
                      py: 0.95,
                      color: isActive ? 'primary.contrastText' : 'text.primary',
                      border: isActive ? 'none' : '1px solid transparent',
                      '&:hover': {
                        backgroundColor: isActive ? undefined : 'rgba(226, 185, 75, 0.1)',
                        borderColor: isActive ? undefined : 'rgba(226, 185, 75, 0.25)',
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}

              {isAuthenticated && (
                <Button
                  onClick={handleLogout}
                  startIcon={<LogoutIcon fontSize="small" />}
                  variant="outlined"
                  color="error"
                  size="small"
                  sx={{
                    ml: 0.5,
                    px: 1.8,
                    py: 0.9,
                    borderColor: 'rgba(251, 113, 133, 0.45)',
                    '&:hover': {
                      borderColor: '#FB7185',
                      backgroundColor: 'rgba(251, 113, 133, 0.1)',
                    },
                  }}
                >
                  Logout
                </Button>
              )}
            </Box>

            {/* Mobile Menu Button (xs and sm) */}
            <IconButton
              color="primary"
              aria-label="open navigation menu"
              onClick={() => setDrawerOpen(true)}
              sx={{
                display: { xs: 'flex', md: 'none' },
                border: '1px solid rgba(226, 185, 75, 0.4)',
                borderRadius: 2.5,
                bgcolor: 'rgba(43, 20, 82, 0.5)',
                flexShrink: 0,
              }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            background: 'linear-gradient(180deg, #0D051A 0%, #241046 100%)',
            borderLeft: '1px solid rgba(226, 185, 75, 0.35)',
          },
        }}
      >
        <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar
            src={clubLogo}
            alt="Citizen Sports Club KV"
            sx={{
              width: 44,
              height: 44,
              border: '2px solid #E2B94B',
              boxShadow: '0 0 16px rgba(226, 185, 75, 0.35)',
            }}
          />
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="subtitle1"
              fontWeight={800}
              lineHeight={1.2}
              noWrap
              sx={{ fontFamily: '"Cinzel", "Outfit", serif', color: '#FAEAAC' }}
            >
              Citizen Sports Club KV
            </Typography>
            <Typography variant="caption" color="primary.main" fontWeight={700}>
              Royal Jersey Portal
            </Typography>
          </Box>
        </Box>
        <Divider />
        <List sx={{ px: 1.5, py: 2 }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <ListItem key={item.label} disablePadding sx={{ mb: 0.75 }}>
                <ListItemButton
                  component={RouterLink}
                  to={item.path}
                  onClick={() => setDrawerOpen(false)}
                  selected={isActive}
                  sx={{
                    borderRadius: 2.5,
                    border: isActive ? '1px solid rgba(226, 185, 75, 0.45)' : '1px solid transparent',
                    '&.Mui-selected': {
                      backgroundColor: 'rgba(226, 185, 75, 0.16)',
                      color: 'primary.light',
                      '&:hover': {
                        backgroundColor: 'rgba(226, 185, 75, 0.22)',
                      },
                    },
                  }}
                >
                  <ListItemIcon sx={{ color: isActive ? 'primary.main' : 'text.secondary', minWidth: 38 }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 700 }} />
                </ListItemButton>
              </ListItem>
            );
          })}

          {isAuthenticated && (
            <ListItem disablePadding sx={{ mt: 2 }}>
              <ListItemButton
                onClick={handleLogout}
                sx={{
                  borderRadius: 2.5,
                  color: 'error.main',
                  border: '1px solid rgba(251, 113, 133, 0.35)',
                }}
              >
                <ListItemIcon sx={{ color: 'error.main', minWidth: 38 }}>
                  <LogoutIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText primary="Logout" primaryTypographyProps={{ fontWeight: 700 }} />
              </ListItemButton>
            </ListItem>
          )}
        </List>
      </Drawer>
    </>
  );
}
