import express from 'express';
const router = express.Router();
import { registerUser, loginUser, getProfile } from '../controllers/authController.js';
// import { registerUser } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getProfile);

export default router;




