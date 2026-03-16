import express from 'express';
import { register, login, getUserProfile, updateUserProfile, addAddress, removeAddress, getAllUsers, changePassword } from '../controllers/authController.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/profile', verifyToken, getUserProfile);
router.put('/profile', verifyToken, updateUserProfile);
router.post('/address', verifyToken, addAddress);
router.delete('/address', verifyToken, removeAddress);
router.put('/change-password', verifyToken, changePassword);

// Admin routes
router.get('/users', verifyToken, isAdmin, getAllUsers);

export default router;
