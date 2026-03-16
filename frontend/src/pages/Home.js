import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Button, Carousel, Form, InputGroup } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaSearch, 
  FaTruck, 
  FaShieldAlt, 
  FaSmile, 
  FaArrowRight, 
  FaTags, 
  FaLeaf, 
  FaAward 
} from 'react-icons/fa';
import apiClient from '../services/api';
import ProductCard from '../components/user/ProductCard';
import Loading from '../components/common/Loading';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const [heroRef, heroInView] = useInView({ triggerOnce: true });
  const [featRef, featInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [whyRef, whyInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    fetchData();
  }, [isAuthenticated]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const requests = [
        apiClient.get('/dashboard/featured'),
        apiClient.get('/dashboard/trending')
      ];

      if (isAuthenticated) {
        requests.push(apiClient.get('/wishlist').catch(() => ({ data: { wishlist: { products: [] } } })));
      }

      const results = await Promise.all(requests);
      
      setFeaturedProducts(results[0].data.products);
      setTrendingProducts(results[1].data.products);
      
      if (isAuthenticated && results[2]) {
        setWishlist(results[2].data.wishlist?.products?.map(p => p.productId) || []);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
    }
  };

  const toggleWishlist = async (productId) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      if (wishlist.includes(productId)) {
        await apiClient.delete('/wishlist', { data: { productId } });
        setWishlist(wishlist.filter(id => id !== productId));
      } else {
        await apiClient.post('/wishlist', { productId });
        setWishlist([...wishlist, productId]);
      }
    } catch (error) {
      console.error('Error toggling wishlist:', error);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="home-page">
      {/* Hero Section with Motion */}
      <section className="hero-section" ref={heroRef}>
        <Carousel className="hero-carousel" fade indicators={false} controls={false} interval={5000}>
          <Carousel.Item>
            <div className="carousel-item-bg hero-1">
              <Container>
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={heroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8 }}
                  className="hero-content"
                >
                  <span className="hero-badge">Organic & Fresh</span>
                  <h1>Fresh Groceries <br/><span>Delivered Daily</span></h1>
                  <p>Quality products at your doorstep with fast delivery and amazing prices.</p>
                  
                  <Form onSubmit={handleSearch} className="hero-search-form">
                    <InputGroup size="lg">
                      <Form.Control
                        placeholder="Search for fresh fruits, veggies..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      <Button type="submit" variant="primary">
                        <FaSearch className="me-2" /> Search
                      </Button>
                    </InputGroup>
                  </Form>
                  
                  <div className="hero-stats">
                    <div className="stat-item">
                      <strong>15k+</strong>
                      <span>Products</span>
                    </div>
                    <div className="stat-item">
                      <strong>100%</strong>
                      <span>Organic</span>
                    </div>
                    <div className="stat-item">
                      <strong>1h</strong>
                      <span>Delivery</span>
                    </div>
                  </div>
                </motion.div>
              </Container>
            </div>
          </Carousel.Item>
        </Carousel>
      </section>

      {/* Feature Cards */}
      <section className="features-strip">
        <Container>
          <Row>
            {[
              { icon: <FaTruck />, title: 'Free Delivery', desc: 'On orders over $50' },
              { icon: <FaShieldAlt />, title: 'Secure Payment', desc: '100% secure checkout' },
              { icon: <FaAward />, title: 'Best Quality', desc: 'Direct from farmers' },
              { icon: <FaSmile />, title: '24/7 Support', desc: 'Always here to help' }
            ].map((feature, idx) => (
              <Col key={idx} md={3} sm={6} className="mb-4 mb-md-0">
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="feature-item"
                >
                  <div className="feature-icon">{feature.icon}</div>
                  <div className="feature-info">
                    <h5>{feature.title}</h5>
                    <p>{feature.desc}</p>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Categories with Motion */}
      <section className="categories-section section-container">
        <Container>
          <div className="section-header">
            <h2 className="section-title">Shop by Category</h2>
            <Link to="/products" className="view-all-link">View All <FaArrowRight /></Link>
          </div>
          <Row className="g-4 mt-2">
            {[
              { name: 'Vegetables', color: '#059669', icon: <FaLeaf /> },
              { name: 'Fruits', color: '#DC2626', icon: <FaTags /> },
              { name: 'Dairy', color: '#2563EB', icon: <FaAward /> },
              { name: 'Bakery', color: '#D97706', icon: <FaSmile /> },
              { name: 'Beverages', color: '#7C3AED', icon: <FaSearch /> },
              { name: 'Snacks', color: '#EC4899', icon: <FaTags /> }
            ].map((cat, idx) => (
              <Col key={cat.name} xs={6} md={4} lg={2}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -10 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link to={`/products?category=${cat.name}`} className="category-card-new">
                    <div className="cat-icon-wrapper" style={{ backgroundColor: `${cat.color}15`, color: cat.color }}>
                      {cat.icon}
                    </div>
                    <div className="category-name">{cat.name}</div>
                  </Link>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Featured Products */}
      <section className="section-container" ref={featRef}>
        <Container>
          <h2 className="section-title text-start">Featured Products</h2>
          <p className="section-subtitle text-start">Handpicked selections for you</p>
          <div className="product-grid">
            {featuredProducts.map((product, idx) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={featInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: idx * 0.1 }}
              >
                <ProductCard
                  product={product}
                  onWishlist={wishlist.includes(product._id)}
                  toggleWishlist={toggleWishlist}
                />
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us" ref={whyRef}>
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={whyInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8 }}
              >
                <span className="hero-badge mb-3">Why Zencart?</span>
                <h2>Bringing Nature's Best <br/><span>To Your Doorstep</span></h2>
                <p className="mt-3 mb-4">We source our products directly from local farmers to ensure you get the freshest ingredients for your kitchen.</p>
                
                <ul className="benefits-list">
                  <li>
                    <div className="check-icon">✓</div>
                    <div>
                      <h6>Freshness Guaranteed</h6>
                      <p>Picked today, delivered tomorrow.</p>
                    </div>
                  </li>
                  <li>
                    <div className="check-icon">✓</div>
                    <div>
                      <h6>Eco-friendly Packaging</h6>
                      <p>Committed to zero waste.</p>
                    </div>
                  </li>
                  <li>
                    <div className="check-icon">✓</div>
                    <div>
                      <h6>Direct Sourcing</h6>
                      <p>Helping local farmers grow.</p>
                    </div>
                  </li>
                </ul>
                <Button as={Link} to="/products" variant="primary" size="lg" className="mt-4">
                  Explore More
                </Button>
              </motion.div>
            </Col>
            <Col lg={6} className="d-none d-lg-block">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={whyInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 1 }}
                className="why-img-container"
              >
                <div className="experience-badge">
                  <strong>10+</strong>
                  <span>Years of Trust</span>
                </div>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Trending Products */}
      <section className="section-container">
        <Container>
          <h2 className="section-title text-start">Trending Now</h2>
          <p className="section-subtitle text-start">Most loved by our customers</p>
          <div className="product-grid">
            {trendingProducts.map((product, idx) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <ProductCard
                  product={product}
                  onWishlist={wishlist.includes(product._id)}
                  toggleWishlist={toggleWishlist}
                />
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <Container>
          <div className="newsletter-card">
            <Row className="align-items-center">
              <Col lg={6}>
                <h3>Join our Newsletter</h3>
                <p>Get daily updates on fresh products and exclusive offers.</p>
              </Col>
              <Col lg={6}>
                <Form className="newsletter-form">
                  <InputGroup>
                    <Form.Control placeholder="Enter your email address" />
                    <Button variant="primary">Subscribe Now</Button>
                  </InputGroup>
                </Form>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="cta-section-new">
        <Container>
          <div className="cta-content">
            <h2>Ready to stock your kitchen?</h2>
            <p>Join thousands of happy customers who trust Zencart for their daily groceries.</p>
            <div className="cta-btns">
              <Button as={Link} to="/products" variant="light" size="lg" className="me-3">
                Shop Now
              </Button>
              <Button as={Link} to="/register" variant="outline-light" size="lg">
                Create Account
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Home;
