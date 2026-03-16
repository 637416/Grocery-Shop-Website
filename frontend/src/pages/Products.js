import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import HorizontalFilter from '../components/user/HorizontalFilter';
import ProductCard from '../components/user/ProductCard';
import Loading from '../components/common/Loading';
import apiClient from '../services/api';
import { useCart } from '../context/CartContext';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ total: 0, pages: 0, currentPage: 1 });
  const [wishlist, setWishlist] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    minPrice: '',
    maxPrice: '',
    sortBy: 'newest',
    page: 1
  });

  useEffect(() => {
    fetchCategories();
    fetchWishlist();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchCategories = async () => {
    try {
      const { data } = await apiClient.get('/products/categories');
      setCategories(data.categories);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchWishlist = async () => {
    try {
      const { data } = await apiClient.get('/wishlist').catch(() => ({}));
      // normalize wishlist to an array of product ID strings
      setWishlist(data.wishlist?.products?.map(p => p.productId?._id || p.productId) || []);
    } catch (error) {
      console.log('Wishlist fetch failed');
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data } = await apiClient.get('/products', { params: filters });
      setProducts(data.products);
      setPagination({
        total: data.total,
        pages: data.pages,
        currentPage: data.currentPage
      });
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    // Convert horizontal filter format to API format
    const apiFilters = {
      search: newFilters.search || '',
      category: newFilters.category || '',
      minPrice: newFilters.minPrice || '',
      maxPrice: newFilters.maxPrice || '',
      sortBy: 'newest',
      page: 1
    };
    setFilters(apiFilters);
  };

  const toggleWishlist = async (productId) => {
    // Use optimistic update to immediately reflect UI change and
    // rollback if API call fails. Capture previous membership first.
    const wasInWishlist = wishlist.includes(productId);
    try {
      if (wasInWishlist) {
        // optimistic remove
        setWishlist(prev => prev.filter(id => id !== productId));
        await apiClient.delete('/wishlist', { data: { productId } });
      } else {
        // optimistic add
        setWishlist(prev => [...prev, productId]);
        await apiClient.post('/wishlist', { productId });
      }
    } catch (error) {
      // rollback to previous state
      if (wasInWishlist) {
        setWishlist(prev => {
          // ensure not duplicated
          return prev.includes(productId) ? prev : [...prev, productId];
        });
      } else {
        setWishlist(prev => prev.filter(id => id !== productId));
      }
      console.error('Error toggling wishlist:', error);
    }
  };

  return (
    <Container className="products-container py-5">
      {/* Results header */}
      <div className="results-header mb-3 d-flex align-items-center justify-content-between">
        <p className="results-info mb-0">
          Showing {((filters.page - 1) * 12) + 1} to {Math.min(filters.page * 12, pagination.total)} of {pagination.total} products
        </p>
      </div>

      {/* Horizontal Filter */}
      <Row>
        <Col xs={12} className="mb-4">
          <HorizontalFilter 
            onFilterChange={handleFilterChange} 
            categories={categories}
            brands={[]} 
            products={products}
          />
        </Col>
      </Row>

      {/* Product grid */}
      {loading ? (
        <Loading />
      ) : products.length > 0 ? (
        <>
          <Row className="g-3">
            {products.map(product => (
              <Col key={product._id} xs={6} sm={4} md={3} lg={3} xl={2}>
                <ProductCard
                  product={product}
                  onWishlist={wishlist.includes(product._id)}
                  toggleWishlist={toggleWishlist}
                />
              </Col>
            ))}
          </Row>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="pagination-section mt-5">
              <button
                className="pagination-btn"
                onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
                disabled={filters.page === 1}
              >
                Previous
              </button>

              {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  className={`pagination-btn ${filters.page === page ? 'active' : ''}`}
                  onClick={() => setFilters({ ...filters, page })}
                >
                  {page}
                </button>
              ))}

              <button
                className="pagination-btn"
                onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
                disabled={filters.page === pagination.pages}
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="no-products">
          <p>No products found matching your criteria.</p>
          <a href="/products" className="btn btn-success">Clear Filters</a>
        </div>
      )}
    </Container>
  );
};

export default Products;
