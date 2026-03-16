import React, { useState, useEffect } from 'react';
import { Form, Button, Badge } from 'react-bootstrap';
import { FaStar, FaRegStar, FaTimes } from 'react-icons/fa';
import { MdClear } from 'react-icons/md';
import './HorizontalFilter.css';

const HorizontalFilter = ({ 
  products = [], 
  onFilterChange, 
  categories = [],
  brands = []
}) => {
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    brand: '',
    minPrice: '',
    maxPrice: '',
    inStock: false
  });

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    const newFilters = { ...filters, [name]: newValue };
    handleFilterChange(newFilters);
  };

  const handleRatingChange = (rating) => {
    const newFilters = { ...filters, rating: rating === filters.rating ? 0 : rating };
    handleFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    const resetFilters = {
      search: '',
      category: '',
      brand: '',
      minPrice: '',
      maxPrice: '',
      inStock: false
    };
    handleFilterChange(resetFilters);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>
        {i < rating ? <FaStar /> : <FaRegStar />}
      </span>
    ));
  };

  return (
    <div className="horizontal-filter">
      <div className="filter-row">
        {/* Search */}
        <div className="filter-item">
          <Form.Control
            type="text"
            placeholder="Search products..."
            name="search"
            value={filters.search}
            onChange={handleInputChange}
            className="filter-input"
          />
        </div>

        {/* Category */}
        <div className="filter-item">
          <Form.Select
            name="category"
            value={filters.category}
            onChange={handleInputChange}
            className="filter-select"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </Form.Select>
        </div>

        {/* Brand */}
        {brands.length > 0 && (
          <div className="filter-item">
            <Form.Select
              name="brand"
              value={filters.brand}
              onChange={handleInputChange}
              className="filter-select"
            >
              <option value="">All Brands</option>
              {brands.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </Form.Select>
          </div>
        )}

        {/* Price Range */}
        <div className="filter-item price-range">
          <Form.Control
            type="number"
            placeholder="Min ₹"
            name="minPrice"
            value={filters.minPrice}
            onChange={handleInputChange}
            className="filter-input price-input"
            min="0"
          />
          <span className="price-separator">-</span>
          <Form.Control
            type="number"
            placeholder="Max ₹"
            name="maxPrice"
            value={filters.maxPrice}
            onChange={handleInputChange}
            className="filter-input price-input"
            min="0"
          />
        </div>

        {/* In Stock */}
        <div className="filter-item">
          <Form.Check
            type="checkbox"
            id="in-stock-horizontal"
            name="inStock"
            checked={filters.inStock}
            onChange={handleInputChange}
            label="In Stock"
            className="stock-checkbox"
          />
        </div>

        {/* Clear All */}
        <div className="filter-item">
          <Button
            variant="outline-secondary"
            onClick={clearAllFilters}
            className="clear-btn"
            size="sm"
          >
            <MdClear className="me-1" />
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HorizontalFilter;