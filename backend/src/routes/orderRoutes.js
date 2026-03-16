import express from 'express';
import { 
  createOrder, 
  getUserOrders, 
  getOrder, 
  getAllOrders, 
  updateOrderStatus,
  getOrderStats
} from '../controllers/orderController.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Protected routes for users
router.post('/', verifyToken, createOrder);
router.get('/user/orders', verifyToken, getUserOrders);
router.get('/:id', verifyToken, getOrder);

// Admin routes
router.get('/', verifyToken, isAdmin, getAllOrders);
router.put('/:id/status', verifyToken, isAdmin, updateOrderStatus);
router.get('/admin/stats', verifyToken, isAdmin, getOrderStats);

export default router;
