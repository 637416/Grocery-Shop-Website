import express from 'express';
import { 
  getDashboardStats, 
  getProductsByCategory, 
  getFeaturedProducts,
  getTrendingProducts
} from '../controllers/dashboardController.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Admin routes
router.get('/stats', verifyToken, isAdmin, getDashboardStats);

// Public routes
router.get('/featured', getFeaturedProducts);
router.get('/trending', getTrendingProducts);
router.get('/category/:category', getProductsByCategory);

export default router;
