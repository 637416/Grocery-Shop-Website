import React from 'react';
import { Container, Button, Row, Col } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';
import './OrderSuccess.css';

const OrderSuccess = () => {
  const { orderId } = useParams();

  return (
    <Container className="order-success-container">
      <Row>
        <Col md={8} className="mx-auto">
          <div className="success-content">
            <FaCheckCircle className="success-icon" />

            <h1>Order Placed Successfully!</h1>
            <p className="order-id">Order ID: <strong>{orderId}</strong></p>

            <div className="success-message">
              <p>Thank you for your order! Your order has been placed successfully.</p>
              <p>You will receive updates about your order via email and SMS.</p>
              <p>Expected delivery: 2-3 business days</p>
            </div>

            <div className="action-buttons">
              <Link to="/" className="btn btn-success btn-lg">
                Back to Home
              </Link>
              <Link to={`/orders/${orderId}`} className="btn btn-outline-success btn-lg">
                Track Order
              </Link>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default OrderSuccess;
