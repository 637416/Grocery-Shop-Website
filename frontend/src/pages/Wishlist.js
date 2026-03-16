import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';
import apiClient from '../services/api';
import Loading from '../components/common/Loading';
import ProductCard from '../components/user/ProductCard';
import { formatPrice } from '../utils/helpers';
import './Wishlist.css';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const { data } = await apiClient.get('/wishlist');
      setWishlist(data.wishlist?.products || []);
    } catch (error) {
      console.error('Error fetching wishlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (productId) => {
    try {
      await apiClient.delete('/wishlist', { data: { productId } });
      setWishlist(wishlist.filter(item => item.productId._id !== productId));
    } catch (error) {
      console.error('Error removing from wishlist:', error);
    }
  };

  const toggleWishlist = async (productId) => {
    await removeFromWishlist(productId);
  };

  if (loading) return <Loading />;

  if (wishlist.length === 0) {
    return (
      <Container className="wishlist-container py-5">
        <Row>
          <Col md={8} className="mx-auto text-center">
            <h2 className="mb-4">Your Wishlist is Empty</h2>
            <p className="mb-4 text-muted">Add products to your wishlist to save them for later!</p>
            <Link to="/products" className="btn btn-success btn-lg">
              Explore Products
            </Link>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container className="wishlist-container py-5">
      <Row className="mb-4">
        <Col>
          <h2>My Wishlist ({wishlist.length})</h2>
        </Col>
      </Row>

      <Row className="g-4">
        {wishlist.map(item => {
          const product = item.productId;
          return (
            <Col key={product._id} xs={12} sm={6} lg={3}>
              <ProductCard
                product={product}
                onWishlist={true}
                toggleWishlist={toggleWishlist}
              />
            </Col>
          );
        })}
      </Row>
    </Container>
  );
};

export default Wishlist;
