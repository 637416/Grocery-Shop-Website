import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaHeart, FaRegHeart, FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { formatPrice, getImageUrl } from '../../utils/helpers';
import './ProductCard.css';

const ProductCard = ({ product, onWishlist, toggleWishlist }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const discountedPrice = product.discount
    ? formatPrice(product.price - (product.price * product.discount / 100))
    : formatPrice(product.price);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} />);
    }
    
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" />);
    }
    
    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} />);
    }
    
    return stars;
  };

  const getStockStatus = () => {
    if (product.stock === 0) return { status: 'out-of-stock', text: 'Out of Stock' };
    if (product.stock <= 5) return { status: 'low-stock', text: 'Low Stock' };
    return { status: 'in-stock', text: 'In Stock' };
  };

  const stockInfo = getStockStatus();

  return (
    <Card className="product-card">
      <div className="product-image-container">
        <Card.Img
          variant="top"
          src={getImageUrl(product.image)}
          alt={product.name}
          className="product-image"
        />
        {product.discount > 0 && (
          <div className="discount-badge">{product.discount}% OFF</div>
        )}
        <button
          className={`wishlist-btn ${onWishlist ? 'active' : ''}`}
          onClick={() => toggleWishlist(product._id)}
          title={onWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {onWishlist ? <FaHeart /> : <FaRegHeart />}
        </button>
        <div className={`stock-status ${stockInfo.status}`}>
          {stockInfo.text}
        </div>
      </div>

      <Card.Body className="product-card-body">
        <Link to={`/product/${product._id}`} className="product-link">
          <Card.Title className="product-name">{product.name}</Card.Title>
        </Link>

        <p className="product-category">{product.category}</p>

        <div className="rating">
          <div className="rating-stars">
            {renderStars(product.rating || 0)}
          </div>
          <span className="rating-text">({product.reviewCount || 0})</span>
        </div>

        <div className="price-section">
          <div className="price">
            {discountedPrice}
            {product.discount > 0 && (
              <span className="original-price">{formatPrice(product.price)}</span>
            )}
          </div>
        </div>

        {product.stock > 0 ? (
          <Button
            className="add-to-cart-btn"
            onClick={handleAddToCart}
          >
            <FaShoppingCart className="me-2" />
            Add to Cart
          </Button>
        ) : (
          <Button className="add-to-cart-btn" disabled style={{ 
            background: 'var(--color-gray-400)', 
            cursor: 'not-allowed' 
          }}>
            Out of Stock
          </Button>
        )}
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
