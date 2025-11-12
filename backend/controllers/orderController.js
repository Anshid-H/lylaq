import Order from '../models/Order.js';
import asyncHandler from '../middleware/asyncHandler.js';
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET);

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod, itemsPrice, taxPrice, shippingPrice, totalPrice } = req.body;

  if (!orderItems || orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items');
  }

  let paymentIntent = null;
  if (paymentMethod === 'card') {
    paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(totalPrice * 100),
      currency: 'usd',
      metadata: { userId: req.user._id.toString() },
    });
  }

  const order = await Order.create({
    user: req.user._id,
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    paymentResult: paymentIntent ? { id: paymentIntent.id, status: paymentIntent.status } : {},
  });

  res.status(201).json({ order, clientSecret: paymentIntent?.client_secret });
});

// @desc    Get logged-in user's orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

// @desc    Get all orders (admin)
// @route   GET /api/orders
// @access  Admin
const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate('user', 'name email');
  res.json(orders);
});

export { createOrder, getMyOrders, getAllOrders };
