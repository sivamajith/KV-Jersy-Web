import express from 'express';
import JerseyOrder from '../models/JerseyOrder.js';
import { getNextOrderSequence } from '../models/Counter.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

const VALID_SLEEVE_TYPES = ['Half Hand', 'Full Hand'];

function validateOrderPayload({ name, size, backNumber, sleeveType }) {
  if (!name || !String(name).trim()) {
    return 'Player / customer name is required.';
  }

  const numericSize = Number(size);
  if (size === undefined || size === null || !String(size).trim() || Number.isNaN(numericSize) || numericSize < 20 || numericSize > 60) {
    return 'Please enter a valid numeric jersey size (20 - 60).';
  }

  const numericBack = Number(backNumber);
  if (backNumber === undefined || backNumber === null || !String(backNumber).trim() || Number.isNaN(numericBack) || numericBack < 1 || numericBack > 99) {
    return 'Please enter a valid back number (1 - 99).';
  }

  if (!VALID_SLEEVE_TYPES.includes(sleeveType)) {
    return 'Sleeve type must be Half Hand or Full Hand.';
  }

  return null;
}

// Public: any user from any device can submit a jersey order
router.post('/', async (req, res) => {
  try {
    const { name, size, backNumber, sleeveType } = req.body || {};
    const validationError = validateOrderPayload({ name, size, backNumber, sleeveType });
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const seq = await getNextOrderSequence();
    const order = await JerseyOrder.create({
      orderId: `CSKV-${seq}`,
      name: String(name).trim(),
      size: String(size).trim(),
      backNumber: String(backNumber).trim(),
      sleeveType,
    });

    return res.status(201).json(order.toJSON());
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create jersey order.', error: error.message });
  }
});

// Protected: admin logged in from any device can view all submitted jersey cards
router.get('/', requireAdmin, async (_req, res) => {
  try {
    const orders = await JerseyOrder.find().sort({ createdAt: -1 });
    return res.json(orders.map((order) => order.toJSON()));
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load jersey orders.', error: error.message });
  }
});

// Protected: admin can update any jersey card
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const { name, size, backNumber, sleeveType } = req.body || {};
    const validationError = validateOrderPayload({ name, size, backNumber, sleeveType });
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const updated = await JerseyOrder.findOneAndUpdate(
      { orderId: req.params.id },
      {
        name: String(name).trim(),
        size: String(size).trim(),
        backNumber: String(backNumber).trim(),
        sleeveType,
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Jersey card not found.' });
    }

    return res.json(updated.toJSON());
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update jersey card.', error: error.message });
  }
});

// Protected: admin can delete any jersey card
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await JerseyOrder.findOneAndDelete({ orderId: req.params.id });
    if (!deleted) {
      return res.status(404).json({ message: 'Jersey card not found.' });
    }

    return res.json({ success: true, id: req.params.id });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete jersey card.', error: error.message });
  }
});

export default router;
