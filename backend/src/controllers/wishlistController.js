import Wishlist from '../models/Wishlist.js';

// Get user wishlist
export const getWishlist = async (req, res, next) => {
  try {
    let wishlist = await Wishlist.findOne({ userId: req.userId }).populate('products.productId');

    if (!wishlist) {
      wishlist = await Wishlist.create({ userId: req.userId, products: [] });
    }

    res.status(200).json({
      success: true,
      wishlist
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Add to wishlist
export const addToWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({ success: false, message: 'Product ID is required' });
    }

    let wishlist = await Wishlist.findOne({ userId: req.userId });

    if (!wishlist) {
      wishlist = await Wishlist.create({
        userId: req.userId,
        products: [{ productId }]
      });
    } else {
      // Check if product already in wishlist
      const exists = wishlist.products.some(p => p.productId.toString() === productId);

      if (exists) {
        return res.status(400).json({ success: false, message: 'Product already in wishlist' });
      }

      wishlist.products.push({ productId });
      await wishlist.save();
    }

    res.status(200).json({
      success: true,
      message: 'Added to wishlist',
      wishlist
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Remove from wishlist
export const removeFromWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({ success: false, message: 'Product ID is required' });
    }

    const wishlist = await Wishlist.findOne({ userId: req.userId });

    if (!wishlist) {
      return res.status(404).json({ success: false, message: 'Wishlist not found' });
    }

    wishlist.products = wishlist.products.filter(p => p.productId.toString() !== productId);
    await wishlist.save();

    res.status(200).json({
      success: true,
      message: 'Removed from wishlist',
      wishlist
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
