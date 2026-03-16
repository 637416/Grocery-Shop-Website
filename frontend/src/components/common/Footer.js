import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <Container>
        <Row className="py-5">
          <Col md={3} sm={6} xs={12} className="mb-4">
            <h5 className="footer-title">Grocery Shop</h5>
            <p className="footer-text">
              Your trusted online destination for fresh groceries delivered to your doorstep.
            </p>
          </Col>

          <Col md={3} sm={6} xs={12} className="mb-4">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/products">Products</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </Col>

          <Col md={3} sm={6} xs={12} className="mb-4">
            <h5 className="footer-title">Support</h5>
            <ul className="footer-links">
              <li><a href="/">FAQ</a></li>
              <li><a href="/">Shipping Info</a></li>
              <li><a href="/">Returns</a></li>
              <li><a href="/">Terms of Service</a></li>
            </ul>
          </Col>

          <Col md={3} sm={6} xs={12} className="mb-4">
            <h5 className="footer-title">Follow Us</h5>
            <div className="social-links">
              <a href="/" className="social-icon"><FaFacebook /></a>
              <a href="/" className="social-icon"><FaTwitter /></a>
              <a href="/" className="social-icon"><FaInstagram /></a>
              <a href="/" className="social-icon"><FaLinkedin /></a>
            </div>
          </Col>
        </Row>

        <Row className="footer-bottom">
          <Col md={6} xs={12} className="mb-2">
            <p className="footer-text mb-0">
              © {currentYear} Grocery Shop. All rights reserved.
            </p>
          </Col>
          <Col md={6} xs={12} className="text-md-end">
            <p className="footer-text mb-0">
              <a href="/privacy">Privacy Policy</a> | <a href="/terms">Terms of Service</a>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
