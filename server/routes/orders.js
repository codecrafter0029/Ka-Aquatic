import express from 'express';
import { Order } from '../models/Order.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// @route   POST api/orders
// @desc    Place a new order
// @access  Private
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { items, total } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Cannot place an order with empty items.' });
    }

    const orderId = `KA-${Math.floor(100000 + Math.random() * 900000)}`;
    const formattedDate = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const newOrder = new Order({
      id: orderId,
      user: req.user.id,
      userEmail: req.user.email,
      date: formattedDate,
      total,
      status: 'Processing',
      items,
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Server error placing order.' });
  }
});

// @route   GET api/orders
// @desc    Get logged-in user's orders
// @access  Private
router.get('/', authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Fetch orders error:', error);
    res.status(500).json({ message: 'Server error retrieving orders.' });
  }
});

// @route   GET api/orders/all
// @desc    Get all orders (Admin only)
// @access  Private/Admin
router.get('/all', authMiddleware, async (req, res) => {
  try {
    if (!req.user.email.toLowerCase().includes('admin')) {
      return res.status(403).json({ message: 'Forbidden. Admin access required.' });
    }
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Fetch all orders error:', error);
    res.status(500).json({ message: 'Server error retrieving all orders.' });
  }
});

// @route   PUT api/orders/:id/status
// @desc    Update order status (Admin only)
// @access  Private/Admin
router.put('/:id/status', authMiddleware, async (req, res) => {
  try {
    if (!req.user.email.toLowerCase().includes('admin')) {
      return res.status(403).json({ message: 'Forbidden. Admin access required.' });
    }

    const { status } = req.body;
    if (!['Processing', 'Shipped', 'Delivered'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value. Must be Processing, Shipped, or Delivered.' });
    }

    const order = await Order.findOneAndUpdate(
      { id: req.params.id },
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    res.json(order);
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Server error updating order status.' });
  }
});

// @route   PUT api/orders/:id/cancel-item
// @desc    Cancel/remove a specific product from an order
// @access  Private
router.put('/:id/cancel-item', authMiddleware, async (req, res) => {
  try {
    const order = await Order.findOne({ id: req.params.id, user: req.user.id });
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    if (order.status !== 'Processing') {
      return res.status(400).json({ message: `Cannot cancel items from an order that is already ${order.status}` });
    }

    const { productId } = req.body;
    const itemIndex = order.items.findIndex(item => item.id === productId);

    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Product not found in this order.' });
    }

    const item = order.items[itemIndex];
    const itemTotal = item.price * item.quantity;

    // Remove the item from the items array
    order.items.splice(itemIndex, 1);
    
    // Update the total
    order.total = Math.max(0, order.total - itemTotal);

    if (order.items.length === 0) {
      // Delete the order if no items remain
      await Order.deleteOne({ _id: order._id });
      return res.json({ message: 'Order cancelled completely as all products were cancelled.', orderDeleted: true });
    } else {
      const updatedOrder = await order.save();
      res.json({ message: 'Product cancelled successfully.', order: updatedOrder });
    }
  } catch (error) {
    console.error('Cancel order item error:', error);
    res.status(500).json({ message: 'Server error cancelling product.' });
  }
});

export default router;
