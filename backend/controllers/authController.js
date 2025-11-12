import bcrypt from "bcryptjs";
// import { validate } from "../middleware/validate.js";
import User from "../models/User.js";
import asyncHandler from "../middleware/asyncHandler.js";
// const asyncHandler = require('../middleware/asyncHandler');
import generateToken from '../utils/generateToken.js';



// const registerUser = asyncHandler(async (req, res) => {
//   const { name, email, password } = req.body;
//   if (!name || !email || !password) {
//     res.status(400);
//     throw new Error("Please provide all required fields");
//   }

//   const userExists = await User.findOne({ email });
//   if (userExists) {
//     res.status(400);
//     throw new Error("User already exists");
//   }

//   const salt = await bcrypt.genSalt(10);
//   const hashedPassword = await bcrypt.hash(password, salt);
//   const user = await User.create({ name, email, password: hashedPassword });

//   res.status(201).json({
//     _id: user.id,
//     name: user.name,
//     email: user.email,
//     role: user.role,
//     token: generateToken(user._id),
//   });
// });

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public

 const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  // Check if user exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({ message: 'User already exists' });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const user = await User.create({ name, email, password: hashedPassword });

  return res.status(201).json({
    success: true,
    message: 'User registered successfully',
    user: {
      _id: user._id,
        name: user.name,
      email: user.email,
      role: user.role,
    },
    token: generateToken(user._id),
  });
});


const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.json({
    _id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id),
  });
});

// @desc    Get current user profile
// @route   GET /api/auth/profile
// @access  Private
const getProfile = asyncHandler(async (req, res) => {
  res.json(req.user);
});

export { registerUser, loginUser, getProfile };
