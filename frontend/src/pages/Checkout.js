import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import apiClient from '../services/api';
import { formatPrice } from '../utils/helpers';
import { FaMobileAlt, FaCreditCard, FaUniversity } from 'react-icons/fa';
import { SiGooglepay } from 'react-icons/si';
import './Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    postalCode: user?.address?.postalCode || '',
    country: user?.address?.country || 'India',
    paymentMethod: 'COD'
  });

  if (cart.length === 0) {
    return (
      <Container className="checkout-container py-5">
        <Alert variant="info">
          Your cart is empty. <a href="/products">Continue shopping</a>
        </Alert>
      </Container>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name || !formData.phone || !formData.street || !formData.city || !formData.postalCode) {
      setError('Please fill all required fields');
      return;
    }

    try {
      setLoading(true);

      const orderData = {
        items: cart.map(item => ({
          productId: item._id,
          productName: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        totalAmount: cartTotal,
        shippingAddress: {
          name: formData.name,
          phone: formData.phone,
          street: formData.street,
          city: formData.city,
          state: formData.state,
          postalCode: formData.postalCode,
          country: formData.country
        },
        paymentMethod: formData.paymentMethod
      };

      const { data } = await apiClient.post('/orders', orderData);

      if (data.success) {
        clearCart();
        navigate(`/order-success/${data.order._id}`);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error placing order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="checkout-container py-5">
      <h2 className="mb-4">Checkout</h2>

      {error && <Alert variant="danger" className="mb-4">{error}</Alert>}

      <Row>
        <Col md={8}>
          <Form onSubmit={handleSubmit}>
            {/* Shipping Address */}
            <Card className="form-card mb-4">
              <Card.Header className="card-header">
                Shipping Address
              </Card.Header>
              <Card.Body>
                <Row>
                  <Col md={12} className="mb-3">
                    <Form.Group>
                      <Form.Label>Full Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={12} className="mb-3">
                    <Form.Group>
                      <Form.Label>Phone Number *</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={12} className="mb-3">
                    <Form.Group>
                      <Form.Label>Street Address *</Form.Label>
                      <Form.Control
                        type="text"
                        name="street"
                        value={formData.street}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label>City *</Form.Label>
                      <Form.Control
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label>State *</Form.Label>
                      <Form.Control
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label>Postal Code *</Form.Label>
                      <Form.Control
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label>Country *</Form.Label>
                      <Form.Control
                        as="select"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                      >
                        <option>India</option>
                        <option>Other</option>
                      </Form.Control>
                    </Form.Group>
                  </Col>
                </Row>
              </Card.Body>
            </Card>

            {/* Payment Method */}
            <Card className="form-card mb-4">
              <Card.Header className="card-header">
                Payment Method
              </Card.Header>
              <Card.Body>
                <div className="payment-methods">
                  {/* UPI */}
                  <div className="payment-option">
                    <Form.Check
                      type="radio"
                      id="upi"
                      name="paymentMethod"
                      value="UPI"
                      checked={formData.paymentMethod === 'UPI'}
                      onChange={handleChange}
                      label={
                        <div className="payment-label">
                          <div className="payment-icon">
                            <FaMobileAlt />
                          </div>
                          <div className="payment-info">
                            <span className="payment-name">UPI</span>
                            <small className="payment-desc">Google Pay, PhonePe, Paytm</small>
                          </div>
                        </div>
                      }
                    />
                  </div>

                  {/* Google Pay */}
                  <div className="payment-option">
                    <Form.Check
                      type="radio"
                      id="gpay"
                      name="paymentMethod"
                      value="GPAY"
                      checked={formData.paymentMethod === 'GPAY'}
                      onChange={handleChange}
                      label={
                        <div className="payment-label">
                          <div className="payment-icon gpay-icon">
                            <SiGooglepay />
                          </div>
                          <div className="payment-info">
                            <span className="payment-name">Google Pay</span>
                            <small className="payment-desc">Fast & secure payments</small>
                          </div>
                        </div>
                      }
                    />
                  </div>

                  {/* Credit Card */}
                  <div className="payment-option">
                    <Form.Check
                      type="radio"
                      id="creditcard"
                      name="paymentMethod"
                      value="CREDIT_CARD"
                      checked={formData.paymentMethod === 'CREDIT_CARD'}
                      onChange={handleChange}
                      label={
                        <div className="payment-label">
                          <div className="payment-icon card-icon">
                            <FaCreditCard />
                          </div>
                          <div className="payment-info">
                            <span className="payment-name">Credit Card</span>
                            <small className="payment-desc">Visa, Mastercard, Amex</small>
                          </div>
                        </div>
                      }
                    />
                  </div>

                  {/* Debit Card */}
                  <div className="payment-option">
                    <Form.Check
                      type="radio"
                      id="debitcard"
                      name="paymentMethod"
                      value="DEBIT_CARD"
                      checked={formData.paymentMethod === 'DEBIT_CARD'}
                      onChange={handleChange}
                      label={
                        <div className="payment-label">
                          <div className="payment-icon debit-icon">
                            <FaCreditCard />
                          </div>
                          <div className="payment-info">
                            <span className="payment-name">Debit Card</span>
                            <small className="payment-desc">All banks supported</small>
                          </div>
                        </div>
                      }
                    />
                  </div>

                  {/* Net Banking */}
                  <div className="payment-option">
                    <Form.Check
                      type="radio"
                      id="netbanking"
                      name="paymentMethod"
                      value="NETBANKING"
                      checked={formData.paymentMethod === 'NETBANKING'}
                      onChange={handleChange}
                      label={
                        <div className="payment-label">
                          <div className="payment-icon bank-icon">
                            <FaUniversity />
                          </div>
                          <div className="payment-info">
                            <span className="payment-name">Net Banking</span>
                            <small className="payment-desc">All major banks</small>
                          </div>
                        </div>
                      }
                    />
                  </div>

                  {/* Cash on Delivery */}
                  <div className="payment-option">
                    <Form.Check
                      type="radio"
                      id="cod"
                      name="paymentMethod"
                      value="COD"
                      checked={formData.paymentMethod === 'COD'}
                      onChange={handleChange}
                      label={
                        <div className="payment-label">
                          <div className="payment-icon cod-icon">
                            💵
                          </div>
                          <div className="payment-info">
                            <span className="payment-name">Cash on Delivery</span>
                            <small className="payment-desc">Pay when order arrives</small>
                          </div>
                        </div>
                      }
                    />
                  </div>
                </div>
              </Card.Body>
            </Card>

            <Button
              variant="success"
              size="lg"
              type="submit"
              className="w-100"
              disabled={loading}
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </Button>
          </Form>
        </Col>

        <Col md={4}>
          <Card className="order-summary-card sticky-top">
            <Card.Header className="card-header">
              Order Summary
            </Card.Header>
            <Card.Body>
              {cart.map(item => (
                <div key={item._id} className="summary-item-row">
                  <div className="item-info">
                    <p className="item-name">{item.name}</p>
                    <p className="item-qty">Qty: {item.quantity}</p>
                  </div>
                  <p className="item-price">{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))}

              <div className="divider"></div>

              <div className="summary-totals">
                <div className="total-row">
                  <span>Subtotal:</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="total-row">
                  <span>Shipping:</span>
                  <span className="free">FREE</span>
                </div>
                <div className="total-row">
                  <span>Tax:</span>
                  <span>₹0</span>
                </div>
                <div className="total-row grand-total">
                  <span>Total:</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Checkout;
