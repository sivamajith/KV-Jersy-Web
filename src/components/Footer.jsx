import React from 'react';
import { Avatar, Box, Container, Divider, Typography } from '@mui/material';
import clubLogo from '../assets/club-logo.jpg';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        pt: { xs: 4, sm: 5 },
        pb: { xs: 3, sm: 4 },
        background: 'linear-gradient(180deg, rgba(13, 5, 26, 0) 0%, rgba(13, 5, 26, 0.72) 100%)',
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        <Divider sx={{ mb: 3, borderColor: 'rgba(226, 185, 75, 0.28)' }} />
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            textAlign: { xs: 'center', sm: 'left' },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar
              src={clubLogo}
              alt="Citizen Sports Club KV"
              sx={{
                width: 34,
                height: 34,
                border: '1.5px solid #E2B94B',
                boxShadow: '0 0 12px rgba(226, 185, 75, 0.35)',
              }}
            />
            <Typography
              variant="body2"
              fontWeight={700}
              sx={{
                fontFamily: '"Cinzel", "Outfit", serif',
                color: '#FAEAAC',
                letterSpacing: '0.03em',
              }}
            >
              Citizen Sports Club KV
            </Typography>
          </Box>
          <Typography variant="caption" color="text.secondary">
            © {new Date().getFullYear()} Citizen Sports Club KV. Royal Edition Teamwear Portal.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
