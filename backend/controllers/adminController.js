import User from '../models/User.js';
import Order from '../models/Order.js';
import asyncHandler from '../middleware/asyncHandler.js';

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Admin
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Admin
const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  user.role = role;
  await user.save();
  res.json(user);
});

// @desc    Get all orders summary
// @route   GET /api/admin/orders
// @access  Admin
const getOrdersSummary = asyncHandler(async (req, res) => {
  const totalOrders = await Order.countDocuments();
  const totalSales = await Order.aggregate([{ $group: { _id: null, total: { $sum: '$totalPrice' } } }]);
  res.json({ totalOrders, totalSales: totalSales[0]?.total || 0 });
});

export { getUsers, updateUserRole, getOrdersSummary };
