import express from 'express';
const router = express.Router();
import { getUsers, updateUserRole, getOrdersSummary } from '../controllers/adminController.js';
import { protect, admin } from '../middleware/auth.js';

router.get('/users', protect, admin, getUsers);
router.put('/users/:id/role', protect, admin, updateUserRole);
router.get('/orders', protect, admin, getOrdersSummary);

export default router;
