// Filter utility functions for the grocery shop

/**
 * Apply all filters to products array
 * @param {Array} products - Array of products
 * @param {Object} filters - Filter object
 * @returns {Array} Filtered products
 */
export const applyFilters = (products, filters) => {
  let filtered = [...products];

  // Category filter
  if (filters.categories && filters.categories.length > 0) {
    filtered = filtered.filter(product => 
      filters.categories.includes(product.category)
    );
  }

  // Brand filter
  if (filters.brands && filters.brands.length > 0) {
    filtered = filtered.filter(product => 
      filters.brands.includes(product.brand)
    );
  }

  // Price range filter
  if (filters.priceRange) {
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange[0] && 
      product.price <= filters.priceRange[1]
    );
  }

  // Rating filter
  if (filters.rating && filters.rating > 0) {
    filtered = filtered.filter(product => 
      (product.rating || 0) >= filters.rating
    );
  }

  // Stock filter
  if (filters.inStock) {
    filtered = filtered.filter(product => product.stock > 0);
  }

  return filtered;
};

/**
 * Sort products based on sort option
 * @param {Array} products - Array of products
 * @param {String} sortBy - Sort option
 * @returns {Array} Sorted products
 */
export const sortProducts = (products, sortBy) => {
  const sorted = [...products];
  
  switch (sortBy) {
    case 'price-low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'discount':
      return sorted.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    case 'newest':
    default:
      return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
};

/**
 * Calculate product counts for each filter option
 * @param {Array} products - Array of products
 * @param {Array} categories - Available categories
 * @param {Array} brands - Available brands
 * @returns {Object} Product counts
 */
export const calculateProductCounts = (products, categories, brands) => {
  const counts = {
    categories: {},
    brands: {},
    ratings: { 4: 0, 3: 0, 2: 0, 1: 0 },
    inStock: 0,
    total: products.length
  };

  // Category counts
  categories.forEach(category => {
    counts.categories[category] = products.filter(p => p.category === category).length;
  });

  // Brand counts
  brands.forEach(brand => {
    counts.brands[brand] = products.filter(p => p.brand === brand).length;
  });

  // Rating counts (4+ stars, 3+ stars, etc.)
  [4, 3, 2, 1].forEach(rating => {
    counts.ratings[rating] = products.filter(p => (p.rating || 0) >= rating).length;
  });

  // In stock count
  counts.inStock = products.filter(p => p.stock > 0).length;

  return counts;
};

/**
 * Get unique values from products array for a specific field
 * @param {Array} products - Array of products
 * @param {String} field - Field name
 * @returns {Array} Unique values
 */
export const getUniqueValues = (products, field) => {
  return [...new Set(products.map(product => product[field]).filter(Boolean))];
};

/**
 * Create filter query string for API calls
 * @param {Object} filters - Filter object
 * @returns {String} Query string
 */
export const createFilterQuery = (filters) => {
  const params = new URLSearchParams();

  if (filters.categories && filters.categories.length > 0) {
    params.append('category', filters.categories.join(','));
  }

  if (filters.brands && filters.brands.length > 0) {
    params.append('brand', filters.brands.join(','));
  }

  if (filters.priceRange) {
    params.append('minPrice', filters.priceRange[0]);
    params.append('maxPrice', filters.priceRange[1]);
  }

  if (filters.rating && filters.rating > 0) {
    params.append('rating', filters.rating);
  }

  if (filters.inStock) {
    params.append('inStock', 'true');
  }

  return params.toString();
};

/**
 * Reset filters to default state
 * @param {Number} maxPrice - Maximum price for range
 * @returns {Object} Default filter state
 */
export const getDefaultFilters = (maxPrice = 1000) => ({
  categories: [],
  brands: [],
  priceRange: [0, maxPrice],
  rating: 0,
  inStock: false
});

/**
 * Check if any filters are active
 * @param {Object} filters - Filter object
 * @param {Object} defaultFilters - Default filter state
 * @returns {Boolean} True if filters are active
 */
export const hasActiveFilters = (filters, defaultFilters) => {
  return (
    filters.categories.length > 0 ||
    filters.brands.length > 0 ||
    filters.priceRange[0] !== defaultFilters.priceRange[0] ||
    filters.priceRange[1] !== defaultFilters.priceRange[1] ||
    filters.rating > 0 ||
    filters.inStock
  );
};

/**
 * Format price for display
 * @param {Number} price - Price value
 * @returns {String} Formatted price
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(price);
};

/**
 * Debounce function for price range updates
 * @param {Function} func - Function to debounce
 * @param {Number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(null, args), delay);
  };
};