import React, { useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  Radio,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CheckroomIcon from '@mui/icons-material/Checkroom';
import SendIcon from '@mui/icons-material/Send';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import StraightenIcon from '@mui/icons-material/Straighten';
import PersonIcon from '@mui/icons-material/Person';
import TagIcon from '@mui/icons-material/Tag';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import { Link as RouterLink } from 'react-router-dom';
import clubLogo from '../assets/club-logo.jpg';
import JerseySvg from '../components/JerseySvg';
import { useJersey } from '../context/JerseyContext';

export default function OrderPage() {
  const { addOrder, isAuthenticated } = useJersey();

  const [name, setName] = useState('');
  const [size, setSize] = useState('40');
  const [backNumber, setBackNumber] = useState('');
  const [sleeveType, setSleeveType] = useState('Half Hand');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedCard, setSubmittedCard] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter player / customer name';
    }
    const numericSize = Number(size);
    if (!size.trim() || Number.isNaN(numericSize) || numericSize < 20 || numericSize > 60) {
      nextErrors.size = 'Enter a valid numeric jersey size (20 - 60)';
    }
    const numericBackNumber = Number(backNumber);
    if (!backNumber.trim() || Number.isNaN(numericBackNumber) || numericBackNumber < 1 || numericBackNumber > 99) {
      nextErrors.backNumber = 'Enter a valid back number (1 - 99)';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const created = await addOrder({ name, size, backNumber, sleeveType });
      setSubmittedCard(created);
      setSnackbarOpen(true);
      setName('');
      setSize('40');
      setBackNumber('');
      setSleeveType('Half Hand');
      setErrors({});
    } catch (err) {
      setSubmitError(err.message || 'Failed to submit jersey order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 }, py: { xs: 2.5, sm: 4, md: 5, lg: 6 } }}>
      {/* Royal Hero Banner */}
      <Card
        sx={{
          mb: { xs: 2.5, sm: 3.5, md: 4.5 },
          p: { xs: 2.5, sm: 3.5, md: 4.5 },
          position: 'relative',
          overflow: 'hidden',
          background:
            'linear-gradient(135deg, rgba(43, 20, 82, 0.94) 0%, rgba(17, 7, 36, 0.96) 55%, rgba(226, 185, 75, 0.24) 100%)',
          border: '1px solid rgba(226, 185, 75, 0.45)',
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
        <Grid container spacing={{ xs: 2.5, sm: 3, md: 4 }} alignItems="center">
          <Grid size={{ xs: 12, sm: 'auto' }} sx={{ display: 'flex', justifyContent: { xs: 'center', sm: 'flex-start' } }}>
            <Avatar
              src={clubLogo}
              alt="Citizen Sports Club KV"
              sx={{
                width: { xs: 84, sm: 96, md: 112 },
                height: { xs: 84, sm: 96, md: 112 },
                border: '3px solid #E2B94B',
                boxShadow: '0 0 36px rgba(226, 185, 75, 0.5)',
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 'grow' }} sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
            <Chip
              icon={<WorkspacePremiumIcon sx={{ fontSize: 16 }} />}
              label="2026 ROYAL EDITION KIT"
              size="small"
              color="primary"
              sx={{ fontWeight: 800, mb: 1.4, letterSpacing: '0.08em', px: 0.75 }}
            />
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: '1.55rem', sm: '2.05rem', md: '2.45rem', lg: '2.75rem' },
                fontWeight: 800,
                lineHeight: 1.15,
                mb: 1,
                background: 'linear-gradient(90deg, #FAF7F0 0%, #FAEAAC 60%, #E2B94B 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Citizen Sports Club KV
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{
                fontSize: { xs: '0.92rem', sm: '1rem' },
                maxWidth: 640,
                mx: { xs: 'auto', sm: 0 },
                lineHeight: 1.6,
              }}
            >
              Customize your official royal club jersey. Enter your name, select your numeric jersey size and back
              number, and choose between Half Hand (Off Hand) or Full Hand sleeves.
            </Typography>
          </Grid>
        </Grid>
      </Card>

      {/* Main Form + Live Card Preview */}
      <Grid container spacing={{ xs: 2.5, sm: 3, md: 4 }} alignItems="stretch">
        {/* Order Form */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: { xs: 2.5, sm: 3.5, md: 4 } }}>
              <Box sx={{ mb: 3 }}>
                <Typography variant="h5" fontWeight={800} sx={{ color: '#FAEAAC' }} gutterBottom>
                  Customize Your Jersey
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Fill in the details below and submit to generate your official royal jersey card.
                </Typography>
              </Box>

              <Divider sx={{ mb: 3 }} />

              {submitError && (
                <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>
                  {submitError}
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit} noValidate>
                <Stack spacing={2.75}>
                  {/* Name Input */}
                  <Box>
                    <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1, color: 'text.primary' }}>
                      Player / Customer Name (வீரர் / வாடிக்கையாளர் பெயர்)
                    </Typography>
                    <TextField
                      fullWidth
                      placeholder="e.g. Karthik V"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      error={Boolean(errors.name)}
                      helperText={errors.name}
                      InputProps={{
                        startAdornment: <PersonIcon sx={{ color: 'primary.main', mr: 1.2 }} />,
                      }}
                    />
                  </Box>

                  {/* Size & Back Number side-by-side on sm+ */}
                  <Grid container spacing={2.5}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1, color: 'text.primary' }}>
                        Jersey Size (Number) (அளவு)
                      </Typography>
                      <TextField
                        fullWidth
                        type="number"
                        placeholder="e.g. 38, 40, 42"
                        value={size}
                        onChange={(e) => {
                          setSize(e.target.value);
                          if (errors.size) setErrors((prev) => ({ ...prev, size: '' }));
                        }}
                        error={Boolean(errors.size)}
                        helperText={errors.size || 'Valid size: 20 - 60'}
                        inputProps={{ min: 20, max: 60 }}
                        InputProps={{
                          startAdornment: <StraightenIcon sx={{ color: 'primary.main', mr: 1.2 }} />,
                        }}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1, color: 'text.primary' }}>
                        Jersey Back Number (பின்புற எண்)
                      </Typography>
                      <TextField
                        fullWidth
                        type="number"
                        placeholder="e.g. 10"
                        value={backNumber}
                        onChange={(e) => {
                          setBackNumber(e.target.value);
                          if (errors.backNumber) setErrors((prev) => ({ ...prev, backNumber: '' }));
                        }}
                        error={Boolean(errors.backNumber)}
                        helperText={errors.backNumber || 'Printed on back (1 - 99)'}
                        inputProps={{ min: 1, max: 99 }}
                        InputProps={{
                          startAdornment: <TagIcon sx={{ color: 'primary.main', mr: 1.2 }} />,
                        }}
                      />
                    </Grid>
                  </Grid>

                  {/* Sleeve Option: Half Hand (Off Hand) vs Full Hand */}
                  <Box>
                    <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.25, color: 'text.primary' }}>
                      Sleeve Type (Half Hand / Full Hand) (அரை கை / முழு கை)
                    </Typography>
                    <Grid container spacing={2}>
                      {[
                        {
                          value: 'Half Hand',
                          title: 'Half Hand (Off Hand) - அரைக்கை',
                        },
                        {
                          value: 'Full Hand',
                          title: 'Full Hand - முழுக்கை',
                        },
                      ].map((option) => {
                        const selected = sleeveType === option.value;
                        return (
                          <Grid key={option.value} size={{ xs: 12, sm: 6 }}>
                            <Box
                              onClick={() => setSleeveType(option.value)}
                              sx={{
                                height: '100%',
                                p: { xs: 1.75, sm: 2 },
                                borderRadius: 2.5,
                                cursor: 'pointer',
                                border: selected
                                  ? '2px solid #E2B94B'
                                  : '1px solid rgba(226, 185, 75, 0.24)',
                                background: selected
                                  ? 'linear-gradient(135deg, rgba(226, 185, 75, 0.22) 0%, rgba(43, 20, 82, 0.9) 100%)'
                                  : 'rgba(13, 5, 26, 0.55)',
                                boxShadow: selected ? '0 8px 24px -6px rgba(226, 185, 75, 0.35)' : 'none',
                                transition: 'all 0.2s ease',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1.25,
                                '&:hover': {
                                  borderColor: '#FAEAAC',
                                },
                              }}
                            >
                              <Radio
                                checked={selected}
                                value={option.value}
                                color="primary"
                                sx={{ p: 0 }}
                              />
                              <Box sx={{ minWidth: 0 }}>
                                <Typography variant="subtitle2" fontWeight={700} color={selected ? 'primary.light' : 'text.primary'}>
                                  {option.title}
                                </Typography>
                              </Box>
                            </Box>
                          </Grid>
                        );
                      })}
                    </Grid>
                  </Box>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={submitting}
                    endIcon={<SendIcon />}
                    sx={{ py: 1.6, fontSize: '1rem', fontWeight: 800, mt: 0.5 }}
                  >
                    {submitting ? 'Submitting...' : 'Submit Jersey Order'}
                  </Button>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Live Jersey Card Preview */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Card
            sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '1px solid rgba(226, 185, 75, 0.42)',
              background:
                'linear-gradient(160deg, rgba(43, 20, 82, 0.94) 0%, rgba(13, 5, 26, 0.96) 72%, rgba(226, 185, 75, 0.16) 100%)',
            }}
          >
            <CardContent
              sx={{
                p: { xs: 2.5, sm: 3, md: 3.5 },
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Chip
                  icon={<CheckroomIcon />}
                  label="LIVE JERSEY PREVIEW"
                  size="small"
                  color="primary"
                  variant="outlined"
                  sx={{ fontWeight: 800, letterSpacing: '0.04em' }}
                />
                <Avatar
                  src={clubLogo}
                  alt="Club Crest"
                  sx={{ width: 34, height: 34, border: '1.5px solid #E2B94B' }}
                />
              </Box>

              <Box sx={{ my: { xs: 1.5, sm: 2 }, py: 1 }}>
                <JerseySvg
                  name={name || 'YOUR NAME'}
                  size={size || '40'}
                  backNumber={backNumber}
                  sleeveType={sleeveType}
                />
              </Box>

              <Box
                sx={{
                  mt: 2,
                  p: 2.25,
                  borderRadius: 2.5,
                  backgroundColor: 'rgba(13, 5, 26, 0.72)',
                  border: '1px solid rgba(226, 185, 75, 0.28)',
                }}
              >
                <Grid container spacing={1.5} alignItems="center">
                  <Grid size={{ xs: 12 }}>
                    <Typography variant="caption" color="text.secondary" fontWeight={700} letterSpacing="0.06em">
                      PLAYER NAME
                    </Typography>
                    <Typography variant="subtitle1" fontWeight={800} noWrap sx={{ color: '#FAF7F0' }}>
                      {name.trim() || 'Your Name'}
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Divider sx={{ borderColor: 'rgba(226, 185, 75, 0.16)' }} />
                  </Grid>
                  <Grid size={{ xs: 4 }}>
                    <Typography variant="caption" color="text.secondary" fontWeight={700} display="block">
                      SIZE
                    </Typography>
                    <Typography variant="subtitle1" fontWeight={800} color="primary.light">
                      #{size || '--'}
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 4 }}>
                    <Typography variant="caption" color="text.secondary" fontWeight={700} display="block">
                      BACK
                    </Typography>
                    <Typography variant="subtitle1" fontWeight={800} color="primary.main">
                      #{backNumber || '--'}
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 4 }}>
                    <Typography variant="caption" color="text.secondary" fontWeight={700} display="block">
                      SLEEVE
                    </Typography>
                    <Typography variant="body2" fontWeight={800} color="secondary.main" sx={{ pt: 0.25 }}>
                      {sleeveType === 'Half Hand' ? 'Half' : 'Full'}
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Submitted Card Display */}
      {submittedCard && (
        <Box sx={{ mt: 4 }}>
          <Card
            sx={{
              border: '1.5px solid #E2B94B',
              background:
                'linear-gradient(135deg, rgba(226, 185, 75, 0.18) 0%, rgba(27, 12, 53, 0.95) 60%)',
            }}
          >
            <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
              <Stack
                direction={{ xs: 'column', md: 'row' }}
                alignItems={{ xs: 'flex-start', md: 'center' }}
                justifyContent="space-between"
                spacing={2.5}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, minWidth: 0, width: '100%' }}>
                  <Avatar
                    sx={{
                      bgcolor: 'rgba(226, 185, 75, 0.22)',
                      color: 'primary.light',
                      width: { xs: 46, sm: 54 },
                      height: { xs: 46, sm: 54 },
                      flexShrink: 0,
                      border: '1.5px solid rgba(226, 185, 75, 0.55)',
                    }}
                  >
                    <CheckCircleIcon fontSize="large" />
                  </Avatar>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="overline" color="primary.light" fontWeight={800} letterSpacing="0.08em">
                      JERSEY CARD GENERATED • {submittedCard.id}
                    </Typography>
                    <Typography variant="h6" fontWeight={800} noWrap>
                      {submittedCard.name}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 0.75 }}>
                      <Chip
                        label={`Size: ${submittedCard.size}`}
                        size="small"
                        color="primary"
                        sx={{ fontWeight: 800 }}
                      />
                      <Chip
                        label={`Back: ${submittedCard.backNumber || '--'}`}
                        size="small"
                        color="primary"
                        variant="outlined"
                        sx={{ fontWeight: 800 }}
                      />
                      <Chip
                        label={
                          submittedCard.sleeveType === 'Half Hand'
                            ? 'Half Hand (Off Hand)'
                            : 'Full Hand'
                        }
                        size="small"
                        color="secondary"
                        variant="outlined"
                        sx={{ fontWeight: 700 }}
                      />
                    </Box>
                  </Box>
                </Box>

                {isAuthenticated && (
                  <Button
                    component={RouterLink}
                    to="/orders"
                    variant="outlined"
                    color="primary"
                    endIcon={<ArrowForwardIcon />}
                    sx={{ width: { xs: '100%', md: 'auto' }, flexShrink: 0 }}
                  >
                    View All Jersey Cards
                  </Button>
                )}
              </Stack>
            </CardContent>
          </Card>
        </Box>
      )}

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity="success"
          variant="filled"
          sx={{ fontWeight: 700 }}
        >
          Jersey order submitted! Your royal card has been created.
        </Alert>
      </Snackbar>
    </Container>
  );
}
