import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControlLabel,
  Grid,
  IconButton,
  InputAdornment,
  Radio,
  RadioGroup,
  Snackbar,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import CheckroomIcon from '@mui/icons-material/Checkroom';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import { Link as RouterLink } from 'react-router-dom';
import clubLogo from '../assets/club-logo.jpg';
import JerseySvg from '../components/JerseySvg';
import { useJersey } from '../context/JerseyContext';

export default function CardsPage() {
  const { orders, loadingOrders, refreshOrders, updateOrder, deleteOrder } = useJersey();

  useEffect(() => {
    refreshOrders().catch(() => {
      // Handled by context / snackbar if needed
    });
  }, [refreshOrders]);

  const [searchQuery, setSearchQuery] = useState('');
  const [sleeveFilter, setSleeveFilter] = useState('All');
  const [sizeFilter, setSizeFilter] = useState('All');

  // Dialog states
  const [viewItem, setViewItem] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);

  // Edit form state
  const [editName, setEditName] = useState('');
  const [editSize, setEditSize] = useState('');
  const [editBackNumber, setEditBackNumber] = useState('');
  const [editSleeve, setEditSleeve] = useState('Half Hand');
  const [editError, setEditError] = useState('');

  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const stats = useMemo(() => {
    const halfCount = orders.filter((o) => o.sleeveType === 'Half Hand').length;
    const fullCount = orders.filter((o) => o.sleeveType === 'Full Hand').length;
    return { total: orders.length, halfCount, fullCount };
  }, [orders]);

  const sizeOptions = useMemo(() => {
    const counts = new Map();
    orders.forEach((order) => {
      const key = String(order.size).trim();
      counts.set(key, (counts.get(key) || 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([size, count]) => ({ size, count }))
      .sort((a, b) => Number(a.size) - Number(b.size));
  }, [orders]);

  const activeSizeFilter =
    sizeFilter === 'All' || sizeOptions.some((opt) => opt.size === sizeFilter)
      ? sizeFilter
      : 'All';

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSleeve = sleeveFilter === 'All' || order.sleeveType === sleeveFilter;
      const matchesSize = activeSizeFilter === 'All' || String(order.size).trim() === activeSizeFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        order.name.toLowerCase().includes(q) ||
        order.size.toLowerCase().includes(q) ||
        String(order.backNumber || '').toLowerCase().includes(q) ||
        order.id.toLowerCase().includes(q);
      return matchesSleeve && matchesSize && matchesSearch;
    });
  }, [orders, searchQuery, sleeveFilter, activeSizeFilter]);

  const handleOpenEdit = (order) => {
    setEditItem(order);
    setEditName(order.name);
    setEditSize(order.size);
    setEditBackNumber(order.backNumber || '');
    setEditSleeve(order.sleeveType);
    setEditError('');
  };

  const handleSaveEdit = async () => {
    const numSize = Number(editSize);
    if (!editName.trim()) {
      setEditError('Name is required.');
      return;
    }
    if (!editSize.trim() || Number.isNaN(numSize) || numSize < 20 || numSize > 60) {
      setEditError('Please enter a valid numeric jersey size (20 - 60).');
      return;
    }
    const numBackNumber = Number(editBackNumber);
    if (!editBackNumber.trim() || Number.isNaN(numBackNumber) || numBackNumber < 1 || numBackNumber > 99) {
      setEditError('Please enter a valid back number (1 - 99).');
      return;
    }
    try {
      await updateOrder(editItem.id, {
        name: editName,
        size: editSize,
        backNumber: editBackNumber,
        sleeveType: editSleeve,
      });
      setEditItem(null);
      setSnackbar({ open: true, message: 'Jersey card updated successfully!', severity: 'success' });
    } catch (err) {
      setEditError(err.message || 'Failed to update jersey card.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;
    try {
      await deleteOrder(deleteItem.id);
      setDeleteItem(null);
      setSnackbar({ open: true, message: 'Jersey card deleted.', severity: 'info' });
    } catch (err) {
      setSnackbar({ open: true, message: err.message || 'Failed to delete jersey card.', severity: 'error' });
    }
  };

  return (
    <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 }, py: { xs: 2.5, sm: 4, md: 5 } }}>
      {/* Header */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'stretch', sm: 'center' }}
        justifyContent="space-between"
        spacing={2}
        sx={{ mb: 3.5 }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, minWidth: 0 }}>
          <Avatar
            src={clubLogo}
            alt="Citizen Sports Club KV"
            sx={{
              width: { xs: 48, sm: 56 },
              height: { xs: 48, sm: 56 },
              flexShrink: 0,
              border: '2px solid #E2B94B',
              boxShadow: '0 0 22px rgba(226, 185, 75, 0.4)',
            }}
          />
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="h4"
              fontWeight={800}
              sx={{
                fontFamily: '"Cinzel", "Outfit", serif',
                fontSize: { xs: '1.35rem', sm: '1.85rem' },
                background: 'linear-gradient(90deg, #FAF7F0 0%, #FAEAAC 60%, #E2B94B 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Jersey Orders & Cards
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Citizen Sports Club KV • Royal Order Management
            </Typography>
          </Box>
        </Box>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25} sx={{ width: { xs: '100%', sm: 'auto' }, flexShrink: 0 }}>
          <Button
            variant="outlined"
            color="primary"
            startIcon={<RefreshIcon />}
            disabled={loadingOrders}
            onClick={() =>
              refreshOrders()
                .then(() => setSnackbar({ open: true, message: 'Jersey cards refreshed.', severity: 'info' }))
                .catch((err) => setSnackbar({ open: true, message: err.message || 'Failed to refresh.', severity: 'error' }))
            }
            sx={{ width: { xs: '100%', sm: 'auto' } }}
          >
            {loadingOrders ? 'Refreshing...' : 'Refresh'}
          </Button>
          <Button
            component={RouterLink}
            to="/"
            variant="contained"
            startIcon={<AddIcon />}
            sx={{ width: { xs: '100%', sm: 'auto' }, flexShrink: 0 }}
          >
            New Jersey Order
          </Button>
        </Stack>
      </Stack>

      {/* Summary Stat Cards */}
      <Grid container spacing={2} sx={{ mb: 3.5 }}>
        {[
          { label: 'Total Jersey Cards', value: stats.total, color: '#FAEAAC' },
          { label: 'Half Hand (Off Hand)', value: stats.halfCount, color: '#E2B94B' },
          { label: 'Full Hand', value: stats.fullCount, color: '#F3D67B' },
        ].map((stat) => (
          <Grid key={stat.label} size={{ xs: 12, sm: 4 }}>
            <Card
              sx={{
                height: '100%',
                borderLeft: `4px solid ${stat.color}`,
                background:
                  'linear-gradient(135deg, rgba(43, 20, 82, 0.88) 0%, rgba(15, 6, 32, 0.94) 75%, rgba(226, 185, 75, 0.1) 100%)',
              }}
            >
              <CardContent sx={{ py: 2.25, px: 2.5 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={700} letterSpacing="0.06em">
                  {stat.label.toUpperCase()}
                </Typography>
                <Typography variant="h4" fontWeight={800} sx={{ mt: 0.5, color: stat.color }}>
                  {stat.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Search and Filter Bar */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
          <Grid container spacing={2} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search by name, size, back number, or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: 'primary.main' }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 1,
                  justifyContent: { xs: 'flex-start', md: 'flex-end' },
                }}
              >
                {['All', 'Half Hand', 'Full Hand'].map((type) => (
                  <Chip
                    key={type}
                    label={type === 'Half Hand' ? 'Half Hand (Off Hand)' : type}
                    clickable
                    onClick={() => setSleeveFilter(type)}
                    color={sleeveFilter === type ? 'primary' : 'default'}
                    variant={sleeveFilter === type ? 'filled' : 'outlined'}
                    sx={{ fontWeight: 700 }}
                  />
                ))}
              </Box>
            </Grid>

            {sizeOptions.length > 0 && (
              <Grid size={{ xs: 12 }}>
                <Divider sx={{ mb: 2 }} />
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: { xs: 'flex-start', sm: 'center' },
                    gap: { xs: 1, sm: 1.5 },
                  }}
                >
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    fontWeight={700}
                    sx={{ letterSpacing: '0.06em', flexShrink: 0 }}
                  >
                    JERSEY SIZES:
                  </Typography>
                  <Box
                    sx={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 1,
                    }}
                  >
                    <Chip
                      label={`All Sizes (${orders.length})`}
                      clickable
                      size="small"
                      onClick={() => setSizeFilter('All')}
                      color={activeSizeFilter === 'All' ? 'secondary' : 'default'}
                      variant={activeSizeFilter === 'All' ? 'filled' : 'outlined'}
                      sx={{ fontWeight: 700 }}
                    />
                    {sizeOptions.map(({ size, count }) => (
                      <Chip
                        key={size}
                        label={`Size ${size} (${count})`}
                        clickable
                        size="small"
                        onClick={() =>
                          setSizeFilter((prev) => (prev === size ? 'All' : size))
                        }
                        color={activeSizeFilter === size ? 'secondary' : 'default'}
                        variant={activeSizeFilter === size ? 'filled' : 'outlined'}
                        sx={{ fontWeight: 700 }}
                      />
                    ))}
                  </Box>
                </Box>
              </Grid>
            )}
          </Grid>
        </CardContent>
      </Card>

      {/* Line-by-Line Cards List */}
      {filteredOrders.length === 0 ? (
        <Card sx={{ py: 6, textAlign: 'center' }}>
          <CardContent>
            <CheckroomIcon sx={{ fontSize: 52, color: 'primary.main', mb: 1 }} />
            <Typography variant="h6" fontWeight={700} gutterBottom>
              No Jersey Cards Found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
              {orders.length === 0
                ? 'Submit a jersey order on the home page to see cards listed here.'
                : 'Try clearing your search or sleeve filter.'}
            </Typography>
            <Button component={RouterLink} to="/" variant="contained">
              Create Jersey Order
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Stack spacing={2}>
          {filteredOrders.map((order, index) => {
            const isFull = order.sleeveType === 'Full Hand';
            return (
              <Card
                key={order.id}
                sx={{
                  transition: 'transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    borderColor: 'rgba(250, 234, 172, 0.65)',
                    boxShadow: '0 18px 36px -12px rgba(5, 2, 12, 0.85)',
                  },
                }}
              >
                <CardContent sx={{ p: { xs: 2, sm: 2.5 }, '&:last-child': { pb: { xs: 2, sm: 2.5 } } }}>
                  <Grid container spacing={{ xs: 1.75, sm: 2 }} alignItems="center">
                    {/* Line Number & Player Name */}
                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75, minWidth: 0 }}>
                        <Avatar
                          sx={{
                            bgcolor: 'rgba(226, 185, 75, 0.18)',
                            color: 'primary.light',
                            fontWeight: 800,
                            flexShrink: 0,
                            border: '1.5px solid rgba(226, 185, 75, 0.55)',
                          }}
                        >
                          {index + 1}
                        </Avatar>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography variant="caption" color="primary.main" fontWeight={700} letterSpacing="0.04em">
                            {order.id}
                          </Typography>
                          <Typography variant="h6" fontWeight={800} noWrap>
                            {order.name}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    {/* Jersey Size, Back Number & Sleeve Type */}
                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                      <Box
                        sx={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: 1,
                          justifyContent: { xs: 'flex-start', sm: 'flex-end', md: 'center' },
                        }}
                      >
                        <Chip
                          label={`Size: ${order.size}`}
                          color="primary"
                          size="small"
                          sx={{ fontWeight: 800, px: 0.5 }}
                        />
                        <Chip
                          label={`Back: ${order.backNumber || '--'}`}
                          color="primary"
                          variant="outlined"
                          size="small"
                          sx={{ fontWeight: 800, px: 0.5 }}
                        />
                        <Chip
                          icon={<CheckroomIcon />}
                          label={isFull ? 'Full Hand' : 'Half Hand (Off Hand)'}
                          color="secondary"
                          variant="outlined"
                          size="small"
                          sx={{ fontWeight: 700, px: 0.5 }}
                        />
                      </Box>
                    </Grid>

                    {/* View, Edit, Delete Actions */}
                    <Grid size={{ xs: 12, md: 4 }}>
                      <Stack
                        direction="row"
                        spacing={1}
                        justifyContent={{ xs: 'space-between', sm: 'flex-end' }}
                      >
                        <Tooltip title="View Jersey Card">
                          <Button
                            size="small"
                            variant="outlined"
                            color="secondary"
                            startIcon={<VisibilityIcon />}
                            onClick={() => setViewItem(order)}
                            sx={{ flexGrow: { xs: 1, sm: 0 } }}
                          >
                            View
                          </Button>
                        </Tooltip>

                        <Tooltip title="Edit Card">
                          <Button
                            size="small"
                            variant="outlined"
                            color="primary"
                            startIcon={<EditIcon />}
                            onClick={() => handleOpenEdit(order)}
                            sx={{ flexGrow: { xs: 1, sm: 0 } }}
                          >
                            Edit
                          </Button>
                        </Tooltip>

                        <Tooltip title="Delete Card">
                          <IconButton
                            size="small"
                            color="error"
                            aria-label="delete jersey card"
                            onClick={() => setDeleteItem(order)}
                            sx={{
                              border: '1px solid rgba(251, 113, 133, 0.38)',
                              borderRadius: 2,
                              px: 1.25,
                              height: 36,
                              flexShrink: 0,
                              '&:hover': {
                                borderColor: '#FB7185',
                                bgcolor: 'rgba(251, 113, 133, 0.1)',
                              },
                            }}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      )}

      {/* VIEW DIALOG */}
      <Dialog open={Boolean(viewItem)} onClose={() => setViewItem(null)} maxWidth="xs" fullWidth>
        {viewItem && (
          <>
            <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1.5, pb: 1.5 }}>
              <Avatar
                src={clubLogo}
                alt="Citizen Sports Club KV"
                sx={{ width: 38, height: 38, border: '1.5px solid #E2B94B' }}
              />
              <Box>
                <Typography
                  variant="subtitle1"
                  fontWeight={800}
                  sx={{ fontFamily: '"Cinzel", "Outfit", serif', color: '#FAEAAC' }}
                >
                  Citizen Sports Club KV
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Royal Jersey Card • {viewItem.id}
                </Typography>
              </Box>
            </DialogTitle>
            <Divider />
            <DialogContent sx={{ pt: 2.5 }}>
              <JerseySvg
                name={viewItem.name}
                size={viewItem.size}
                backNumber={viewItem.backNumber}
                sleeveType={viewItem.sleeveType}
              />
              <Stack
                spacing={1.5}
                sx={{
                  mt: 2.5,
                  p: 2,
                  borderRadius: 2.5,
                  bgcolor: 'rgba(13, 5, 26, 0.72)',
                  border: '1px solid rgba(226, 185, 75, 0.28)',
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Player Name
                  </Typography>
                  <Typography variant="body2" fontWeight={800} textAlign="right">
                    {viewItem.name}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Jersey Size (Number)
                  </Typography>
                  <Typography variant="body2" fontWeight={800} color="primary.light">
                    {viewItem.size}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Jersey Type
                  </Typography>
                  <Typography variant="body2" fontWeight={800} color="secondary.main">
                    {viewItem.sleeveType === 'Half Hand' ? 'Half Hand (Off Hand)' : 'Full Hand'}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Back Number
                  </Typography>
                  <Typography variant="body2" fontWeight={800} color="primary.main">
                    {viewItem.backNumber || '--'}
                  </Typography>
                </Box>
              </Stack>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2.5 }}>
              <Button onClick={() => setViewItem(null)} variant="contained" fullWidth>
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* UPDATE / EDIT DIALOG */}
      <Dialog open={Boolean(editItem)} onClose={() => setEditItem(null)} maxWidth="xs" fullWidth>
        <DialogTitle fontWeight={800} sx={{ color: '#FAEAAC' }}>
          Update Jersey Card
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ pt: 2.5 }}>
          <Stack spacing={2.5}>
            {editError && <Alert severity="error">{editError}</Alert>}
            <TextField
              fullWidth
              label="Player / Customer Name"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
            />
            <TextField
              fullWidth
              label="Jersey Size (Number)"
              type="number"
              inputProps={{ min: 20, max: 60 }}
              value={editSize}
              onChange={(e) => setEditSize(e.target.value)}
            />
            <TextField
              fullWidth
              label="Jersey Back Number"
              type="number"
              inputProps={{ min: 1, max: 99 }}
              value={editBackNumber}
              onChange={(e) => setEditBackNumber(e.target.value)}
              helperText="This number will be printed on the back"
            />
            <Box>
              <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                Sleeve Type
              </Typography>
              <RadioGroup
                value={editSleeve}
                onChange={(e) => setEditSleeve(e.target.value)}
                sx={{ flexDirection: { xs: 'column', sm: 'row' } }}
              >
                <FormControlLabel
                  value="Half Hand"
                  control={<Radio />}
                  label="Half Hand (Off Hand)"
                />
                <FormControlLabel value="Full Hand" control={<Radio />} label="Full Hand" />
              </RadioGroup>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: { xs: 2, sm: 3 }, pb: 2.5, gap: 1 }}>
          <Button
            onClick={() => setEditItem(null)}
            variant="outlined"
            color="inherit"
            sx={{ flexGrow: { xs: 1, sm: 0 } }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSaveEdit}
            variant="contained"
            sx={{ flexGrow: { xs: 1, sm: 0 } }}
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* DELETE CONFIRMATION DIALOG */}
      <Dialog open={Boolean(deleteItem)} onClose={() => setDeleteItem(null)} maxWidth="xs" fullWidth>
        <DialogTitle fontWeight={800}>Delete Jersey Card?</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Are you sure you want to delete the jersey card for{' '}
            <strong>{deleteItem?.name}</strong> ({deleteItem?.id})? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: { xs: 2, sm: 3 }, pb: 2.5, gap: 1 }}>
          <Button
            onClick={() => setDeleteItem(null)}
            variant="outlined"
            color="inherit"
            sx={{ flexGrow: { xs: 1, sm: 0 } }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDelete}
            variant="contained"
            color="error"
            sx={{ flexGrow: { xs: 1, sm: 0 } }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3500}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          variant="filled"
          sx={{ fontWeight: 700 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
