import Product from '../models/Product.js';

// Get dashboard stats - Admin
export const getDashboardStats = async (req, res, next) => {
  try {
    // Get total products
    const totalProducts = await Product.countDocuments();

    // Get total stock
    const totalStockResult = await Product.aggregate([
      { $group: { _id: null, totalStock: { $sum: '$stock' } } }
    ]);
    const totalStock = totalStockResult[0]?.totalStock || 0;

    // Get low stock products (< 10)
    const lowStockProducts = await Product.countDocuments({ stock: { $lt: 10 } });

    // Get product categories
    const categories = await Product.distinct('category');

    res.status(200).json({
      success: true,
      stats: {
        totalProducts,
        totalStock,
        lowStockProducts,
        categoriesCount: categories.length
      }
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get products by category
export const getProductsByCategory = async (req, res, next) => {
  try {
    const { category } = req.params;

    const products = await Product.find({ category })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      products
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get featured products (top rated)
export const getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await Product.find()
      .sort({ rating: -1, reviewCount: -1 })
      .limit(8);

    res.status(200).json({
      success: true,
      products
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get trending products (most reviewed)
export const getTrendingProducts = async (req, res, next) => {
  try {
    const products = await Product.find()
      .sort({ reviewCount: -1 })
      .limit(8);

    res.status(200).json({
      success: true,
      products
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
