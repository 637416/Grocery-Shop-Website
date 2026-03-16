import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Form, Alert } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaHeart, FaRegHeart } from 'react-icons/fa';
import apiClient from '../services/api';
import Loading from '../components/common/Loading';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice, getImageUrl } from '../utils/helpers';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [onWishlist, setOnWishlist] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchProduct();
    fetchReviews();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const { data } = await apiClient.get(`/products/${id}`);
      setProduct(data.product);

      // Check if in wishlist
      try {
        const wishlistData = await apiClient.get('/wishlist');
        const inWishlist = wishlistData.data.wishlist?.products?.some(
          p => p.productId === id
        );
        setOnWishlist(inWishlist || false);
      } catch (e) {
        // Not authenticated or wishlist error
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const { data } = await apiClient.get(`/products/${id}/reviews`);
      setReviews(data.reviews || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setMessage('Added to cart successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleToggleWishlist = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      if (onWishlist) {
        await apiClient.delete('/wishlist', { data: { productId: id } });
        setOnWishlist(false);
        setMessage('Removed from wishlist');
      } else {
        await apiClient.post('/wishlist', { productId: id });
        setOnWishlist(true);
        setMessage('Added to wishlist');
      }
      setTimeout(() => setMessage(''), 2000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error updating wishlist');
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      setSubmitting(true);
      await apiClient.post(`/products/${id}/review`, { rating, comment });
      setComment('');
      setRating(5);
      fetchReviews();
      setMessage('Review submitted successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error submitting review');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loading />;
  if (!product) return <div className="container my-5"><p>Product not found</p></div>;

  const discountedPrice = product.discount
    ? product.price - (product.price * product.discount / 100)
    : product.price;

  return (
    <Container className="product-details-container py-5">
      {message && <Alert variant={message.includes('Error') ? 'danger' : 'success'} className="mb-4">{message}</Alert>}

      <Row className="mb-4">
        <Col md={6} className="mb-4 mb-md-0">
          <div className="product-image-large">
            <img src={getImageUrl(product.image)} alt={product.name} />
            {product.discount > 0 && (
              <div className="discount-badge-large">{product.discount}% OFF</div>
            )}
          </div>
        </Col>

        <Col md={6}>
          <div className="product-info">
            <h1 className="product-title">{product.name}</h1>
            <p className="product-category-info">{product.category}</p>

            <div className="rating-info">
              {'⭐'.repeat(Math.round(product.rating))} ({product.reviewCount} reviews)
            </div>

            <div className="price-section">
              <span className="current-price">{formatPrice(discountedPrice)}</span>
              {product.discount > 0 && (
                <span className="original-price">{formatPrice(product.price)}</span>
              )}
            </div>

            <p className="product-description">{product.description}</p>

            <div className="stock-info">
              {product.stock > 0 ? (
                <span className="in-stock">✓ In Stock ({product.stock} available)</span>
              ) : (
                <span className="out-of-stock">Out of Stock</span>
              )}
            </div>

            <div className="purchase-section">
              <div className="quantity-selector">
                <label>Quantity:</label>
                <div className="quantity-controls">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                  <input type="number" value={quantity} readOnly />
                  <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>+</button>
                </div>
              </div>

              <Button
                variant="success"
                size="lg"
                className="add-to-cart-btn-large"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <FaShoppingCart className="me-2" />
                Add to Cart
              </Button>

              <Button
                variant="outline-danger"
                size="lg"
                onClick={handleToggleWishlist}
              >
                {onWishlist ? (
                  <>
                    <FaHeart className="me-2" />
                    Remove from Wishlist
                  </>
                ) : (
                  <>
                    <FaRegHeart className="me-2" />
                    Add to Wishlist
                  </>
                )}
              </Button>
            </div>
          </div>
        </Col>
      </Row>

      {/* Reviews Section */}
      <Row className="mt-5">
        <Col md={8}>
          <div className="reviews-section">
            <h3 className="reviews-title">Customer Reviews</h3>

            {isAuthenticated && (
              <div className="review-form-section">
                <h5>Leave a Review</h5>
                <Form onSubmit={handleSubmitReview}>
                  <Form.Group className="mb-3">
                    <Form.Label>Rating</Form.Label>
                    <div className="rating-input">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          type="button"
                          className={`star-btn ${rating >= star ? 'active' : ''}`}
                          onClick={() => setRating(star)}
                        >
                          ⭐
                        </button>
                      ))}
                    </div>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Comment</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Share your experience..."
                    />
                  </Form.Group>

                  <Button
                    variant="success"
                    type="submit"
                    disabled={submitting || !comment.trim()}
                  >
                    {submitting ? 'Submitting...' : 'Submit Review'}
                  </Button>
                </Form>
              </div>
            )}

            {reviews.length > 0 ? (
              <div className="reviews-list">
                {reviews.map((review, index) => (
                  <div key={index} className="review-item">
                    <div className="review-header">
                      <strong>{review.userName || 'Anonymous'}</strong>
                      <span className="review-rating">{'⭐'.repeat(review.rating)}</span>
                    </div>
                    <p className="review-comment">{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-reviews">No reviews yet. Be the first to review!</p>
            )}
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetails;
