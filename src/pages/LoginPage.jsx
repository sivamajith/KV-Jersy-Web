import React, { useEffect, useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import LoginIcon from '@mui/icons-material/Login';
import { useNavigate } from 'react-router-dom';
import clubLogo from '../assets/club-logo.jpg';
import { useJersey } from '../context/JerseyContext';

export default function LoginPage() {
  const { isAuthenticated, login } = useJersey();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/orders', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }
    setSubmitting(true);
    const result = await login(email, password);
    setSubmitting(false);
    if (result.success) {
      navigate('/orders', { replace: true });
    } else {
      setError(result.message);
    }
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        px: { xs: 2, sm: 3 },
        py: { xs: 4, sm: 6, md: 8 },
        minHeight: 'calc(100vh - 190px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Card
        sx={{
          width: '100%',
          maxWidth: { xs: '100%', sm: 450, md: 470 },
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid rgba(226, 185, 75, 0.42)',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: 'linear-gradient(90deg, transparent 0%, #FAEAAC 50%, transparent 100%)',
          },
        }}
      >
        <CardContent sx={{ p: { xs: 2.75, sm: 4 } }}>
          <Stack alignItems="center" textAlign="center" spacing={1.5} sx={{ mb: 3.5 }}>
            <Avatar
              src={clubLogo}
              alt="Citizen Sports Club KV"
              sx={{
                width: { xs: 74, sm: 86 },
                height: { xs: 74, sm: 86 },
                border: '3px solid #E2B94B',
                boxShadow: '0 0 32px rgba(226, 185, 75, 0.45)',
              }}
            />
            <Typography
              variant="h5"
              fontWeight={800}
              sx={{
                fontFamily: '"Cinzel", "Outfit", serif',
                background: 'linear-gradient(90deg, #FAF7F0 0%, #FAEAAC 60%, #E2B94B 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Admin Portal Login
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 340 }}>
              Sign in to view, update, and manage all <strong>Citizen Sports Club KV</strong> royal jersey cards.
            </Typography>
          </Stack>

          {error && (
            <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2.5 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} noValidate>
            <Stack spacing={2.5}>
              <TextField
                fullWidth
                label="Admin Email"
                type="email"
                placeholder="admin@citizensportsclubkv.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon sx={{ color: 'primary.main' }} />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon sx={{ color: 'primary.main' }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                        sx={{ color: 'text.secondary' }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={submitting}
                endIcon={<LoginIcon />}
                sx={{ py: 1.5, fontSize: '1rem', fontWeight: 800, mt: 0.5 }}
              >
                {submitting ? 'Signing In...' : 'Open Jersey Cards Page'}
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
