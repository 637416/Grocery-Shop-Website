import Product from '../models/Product.js';
import { validateProductInput } from '../utils/validators.js';

// Get all products (with search, filter, pagination)
export const getAllProducts = async (req, res, next) => {
  try {
    const { page = 1, limit = 12, search, category, minPrice, maxPrice, sortBy } = req.query;

    let filter = {};

    // Search filter
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Category filter
    if (category) {
      filter.category = category;
    }

    // Price filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }

    const skip = (page - 1) * limit;

    let sortOrder = { createdAt: -1 };
    if (sortBy === 'price-low') sortOrder = { price: 1 };
    if (sortBy === 'price-high') sortOrder = { price: -1 };
    if (sortBy === 'rating') sortOrder = { rating: -1 };
    if (sortBy === 'newest') sortOrder = { createdAt: -1 };

    const products = await Product.find(filter)
      .limit(parseInt(limit))
      .skip(skip)
      .sort(sortOrder);

    const total = await Product.countDocuments(filter);

    res.status(200).json({
      success: true,
      products,
      total,
      pages: Math.ceil(total / limit),
      currentPage: parseInt(page)
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get single product
export const getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({
      success: true,
      product
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get categories
export const getCategories = async (req, res, next) => {
  try {
    const categories = await Product.distinct('category');

    res.status(200).json({
      success: true,
      categories
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Admin - Create product
export const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, category, stock, discount, tags } = req.body;

    validateProductInput(name, price, category, stock);

    // Image upload path
    const image = req.file ? `/uploads/${req.file.filename}` : '';

    if (!image) {
      return res.status(400).json({ success: false, message: 'Please upload an image' });
    }

    const product = await Product.create({
      name,
      description,
      price,
      category,
      stock,
      image,
      discount: discount || 0,
      tags: tags ? JSON.parse(tags) : []
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Admin - Update product
export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, stock, discount, tags } = req.body;

    let product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    validateProductInput(name || product.name, price || product.price, category || product.category, stock !== undefined ? stock : product.stock);

    const updateData = {
      name: name || product.name,
      description: description || product.description,
      price: price || product.price,
      category: category || product.category,
      stock: stock !== undefined ? stock : product.stock,
      discount: discount !== undefined ? discount : product.discount,
      tags: tags ? JSON.parse(tags) : product.tags
    };

    // If new image is uploaded
    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    product = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Admin - Delete product
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Add product review
export const addProductReview = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rating, comment } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5' });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Check if user already reviewed this product
    const existingReview = product.reviews.find(review => review.userId.toString() === req.userId.toString());

    if (existingReview) {
      // Update existing review
      existingReview.rating = rating;
      existingReview.comment = comment;
    } else {
      // Add new review
      product.reviews.push({
        userId: req.userId,
        rating,
        comment
      });
    }

    product.calculateAverageRating();
    await product.save();

    res.status(200).json({
      success: true,
      message: 'Review added successfully',
      product
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get product reviews
export const getProductReviews = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({
      success: true,
      reviews: product.reviews,
      rating: product.rating,
      reviewCount: product.reviewCount
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
