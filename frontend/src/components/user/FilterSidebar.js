import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Badge, Offcanvas } from 'react-bootstrap';
import { FaFilter, FaTimes, FaStar, FaRegStar } from 'react-icons/fa';
import { MdClear } from 'react-icons/md';
import './FilterSidebar.css';

const FilterSidebar = ({ 
  products = [], 
  onFilterChange, 
  categories = [],
  brands = [],
  showMobile = false,
  onCloseMobile = () => {}
}) => {
  const [filters, setFilters] = useState({
    categories: [],
    brands: [],
    priceRange: [0, 1000],
    rating: 0,
    inStock: false
  });

  const [productCounts, setProductCounts] = useState({
    categories: {},
    brands: {},
    ratings: {}
  });

  // Calculate product counts for each filter
  useEffect(() => {
    const counts = {
      categories: {},
      brands: {},
      ratings: { 4: 0, 3: 0, 2: 0, 1: 0 }
    };

    categories.forEach(cat => {
      counts.categories[cat] = products.filter(p => p.category === cat).length;
    });

    brands.forEach(brand => {
      counts.brands[brand] = products.filter(p => p.brand === brand).length;
    });

    [4, 3, 2, 1].forEach(rating => {
      counts.ratings[rating] = products.filter(p => p.rating >= rating).length;
    });

    setProductCounts(counts);
  }, [products, categories, brands]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleCategoryChange = (category) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    
    handleFilterChange({ ...filters, categories: newCategories });
  };

  const handleBrandChange = (brand) => {
    const newBrands = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand];
    
    handleFilterChange({ ...filters, brands: newBrands });
  };

  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value);
    const newRange = e.target.name === 'minPrice' 
      ? [value, filters.priceRange[1]]
      : [filters.priceRange[0], value];
    
    handleFilterChange({ ...filters, priceRange: newRange });
  };

  const handleRatingChange = (rating) => {
    handleFilterChange({ ...filters, rating: rating === filters.rating ? 0 : rating });
  };

  const handleStockChange = () => {
    handleFilterChange({ ...filters, inStock: !filters.inStock });
  };

  const clearAllFilters = () => {
    const resetFilters = {
      categories: [],
      brands: [],
      priceRange: [0, 1000],
      rating: 0,
      inStock: false
    };
    handleFilterChange(resetFilters);
  };

  const renderStars = (rating, isActive = false) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : ''} ${isActive ? 'active' : ''}`}>
        {i < rating ? <FaStar /> : <FaRegStar />}
      </span>
    ));
  };

  const FilterContent = () => (
    <div className="filter-sidebar-content">
      {/* Header */}
      <div className="filter-header">
        <h5 className="filter-title">
          <FaFilter className="me-2" />
          Filters
        </h5>
        <Button 
          variant="link" 
          className="clear-all-btn"
          onClick={clearAllFilters}
        >
          <MdClear className="me-1" />
          Clear All
        </Button>
      </div>

      {/* Categories */}
      <Card className="filter-card">
        <Card.Header className="filter-card-header">
          <h6>Categories</h6>
        </Card.Header>
        <Card.Body className="filter-card-body">
          {categories.map(category => (
            <Form.Check
              key={category}
              type="checkbox"
              id={`category-${category}`}
              className="filter-checkbox"
              checked={filters.categories.includes(category)}
              onChange={() => handleCategoryChange(category)}
              label={
                <div className="filter-label-with-count">
                  <span>{category}</span>
                  <Badge bg="light" text="dark" className="count-badge">
                    {productCounts.categories[category] || 0}
                  </Badge>
                </div>
              }
            />
          ))}
        </Card.Body>
      </Card>

      {/* Price Range */}
      <Card className="filter-card">
        <Card.Header className="filter-card-header">
          <h6>Price Range</h6>
        </Card.Header>
        <Card.Body className="filter-card-body">
          <div className="price-range-container">
            <div className="price-inputs">
              <div className="price-input-group">
                <label>Min</label>
                <Form.Control
                  type="number"
                  name="minPrice"
                  value={filters.priceRange[0]}
                  onChange={handlePriceChange}
                  min="0"
                  className="price-input"
                />
              </div>
              <div className="price-separator">to</div>
              <div className="price-input-group">
                <label>Max</label>
                <Form.Control
                  type="number"
                  name="maxPrice"
                  value={filters.priceRange[1]}
                  onChange={handlePriceChange}
                  min="0"
                  className="price-input"
                />
              </div>
            </div>
            <Form.Range
              min="0"
              max="1000"
              value={filters.priceRange[1]}
              onChange={(e) => handlePriceChange({ target: { name: 'maxPrice', value: e.target.value } })}
              className="price-slider"
            />
          </div>
        </Card.Body>
      </Card>

      {/* Brands */}
      {brands.length > 0 && (
        <Card className="filter-card">
          <Card.Header className="filter-card-header">
            <h6>Brands</h6>
          </Card.Header>
          <Card.Body className="filter-card-body">
            {brands.map(brand => (
              <Form.Check
                key={brand}
                type="checkbox"
                id={`brand-${brand}`}
                className="filter-checkbox"
                checked={filters.brands.includes(brand)}
                onChange={() => handleBrandChange(brand)}
                label={
                  <div className="filter-label-with-count">
                    <span>{brand}</span>
                    <Badge bg="light" text="dark" className="count-badge">
                      {productCounts.brands[brand] || 0}
                    </Badge>
                  </div>
                }
              />
            ))}
          </Card.Body>
        </Card>
      )}

      {/* Rating */}
      <Card className="filter-card">
        <Card.Header className="filter-card-header">
          <h6>Customer Rating</h6>
        </Card.Header>
        <Card.Body className="filter-card-body">
          {[4, 3, 2, 1].map(rating => (
            <div
              key={rating}
              className={`rating-filter ${filters.rating === rating ? 'active' : ''}`}
              onClick={() => handleRatingChange(rating)}
            >
              <div className="rating-stars">
                {renderStars(rating, filters.rating === rating)}
                <span className="rating-text">& Up</span>
              </div>
              <Badge bg="light" text="dark" className="count-badge">
                {productCounts.ratings[rating] || 0}
              </Badge>
            </div>
          ))}
        </Card.Body>
      </Card>

      {/* Availability */}
      <Card className="filter-card">
        <Card.Header className="filter-card-header">
          <h6>Availability</h6>
        </Card.Header>
        <Card.Body className="filter-card-body">
          <Form.Check
            type="checkbox"
            id="in-stock"
            className="filter-checkbox"
            checked={filters.inStock}
            onChange={handleStockChange}
            label="In Stock Only"
          />
        </Card.Body>
      </Card>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="filter-sidebar d-none d-lg-block">
        <FilterContent />
      </div>

      {/* Mobile Offcanvas */}
      <Offcanvas 
        show={showMobile} 
        onHide={onCloseMobile} 
        placement="start"
        className="filter-offcanvas"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>
            <FaFilter className="me-2" />
            Filters
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <FilterContent />
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default FilterSidebar;