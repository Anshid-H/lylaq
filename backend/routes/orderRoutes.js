import express from 'express';
const router = express.Router();
import { createOrder, getMyOrders, getAllOrders } from '../controllers/orderController.js';
import { protect, admin } from '../middleware/auth.js';

router.route('/').post(protect, createOrder).get(protect, admin, getAllOrders);
router.get('/myorders', protect, getMyOrders);

export default router;
