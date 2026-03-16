import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';
import apiClient from '../services/api';
import Loading from '../components/common/Loading';
import { formatPrice, formatDate } from '../utils/helpers';
import { FaBox, FaTruck, FaCheckCircle, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, [filter]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const params = filter !== 'all' ? { status: filter } : {};
      const { data } = await apiClient.get('/orders/user/orders', { params });
      setOrders(data.orders || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      pending: 'warning',
      confirmed: 'info',
      processing: 'info',
      shipped: 'primary',
      delivered: 'success',
      cancelled: 'danger'
    };
    return statusColors[status] || 'secondary';
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: <FaClock className="status-icon pending-icon" />,
      confirmed: <FaBox className="status-icon confirmed-icon" />,
      processing: <FaBox className="status-icon processing-icon" />,
      shipped: <FaTruck className="status-icon shipped-icon" />,
      delivered: <FaCheckCircle className="status-icon delivered-icon" />,
      cancelled: <FaClock className="status-icon cancelled-icon" />
    };
    return icons[status] || icons.pending;
  };

  const getTrackingTimeline = (order) => {
    const statuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];
    const currentStatusIndex = statuses.indexOf(order.status);
    
    return (
      <div className="tracking-timeline">
        {statuses.map((status, index) => (
          <div key={status} className={`timeline-item ${index <= currentStatusIndex ? 'completed' : ''} ${status === order.status ? 'current' : ''}`}>
            <div className="timeline-marker">
              {index <= currentStatusIndex ? getStatusIcon(status) : <div className="timeline-dot"></div>}
            </div>
            <div className="timeline-content">
              <p className="timeline-status">{status.charAt(0).toUpperCase() + status.slice(1)}</p>
              {status === 'pending' && <small>Order received</small>}
              {status === 'confirmed' && <small>Payment confirmed</small>}
              {status === 'processing' && <small>Preparing shipment</small>}
              {status === 'shipped' && <small>{order.trackingNumber ? `Tracking: ${order.trackingNumber}` : 'In transit'}</small>}
              {status === 'delivered' && <small>Delivered successfully</small>}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const getEstimatedDelivery = (order) => {
    if (order.estimatedDelivery) {
      const date = new Date(order.estimatedDelivery);
      return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
    }
    // Calculate estimated delivery as 5-7 days from order creation
    const created = new Date(order.createdAt);
    const estimated = new Date(created.getTime() + (6 * 24 * 60 * 60 * 1000));
    return estimated.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  if (loading) return <Loading />;

  return (
    <Container className="orders-container py-5">
      <Row className="mb-4">
        <Col>
          <h2 className="orders-title">📦 Track Your Orders</h2>

          <div className="filter-buttons mt-3">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Orders
            </button>
            <button
              className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => setFilter('pending')}
            >
              Pending
            </button>
            <button
              className={`filter-btn ${filter === 'shipped' ? 'active' : ''}`}
              onClick={() => setFilter('shipped')}
            >
              Shipped
            </button>
            <button
              className={`filter-btn ${filter === 'delivered' ? 'active' : ''}`}
              onClick={() => setFilter('delivered')}
            >
              Delivered
            </button>
            <button
              className={`filter-btn ${filter === 'cancelled' ? 'active' : ''}`}
              onClick={() => setFilter('cancelled')}
            >
              Cancelled
            </button>
          </div>
        </Col>
      </Row>

      {orders.length > 0 ? (
        orders.map(order => (
          <Card key={order._id} className="order-card mb-4">
            <Card.Body>
              {/* Order Header */}
              <Row className="mb-4">
                <Col md={6}>
                  <h5 className="order-id">Order #{order._id.slice(-8).toUpperCase()}</h5>
                  <p className="order-date">
                    <FaClock className="icon-small" />
                    {formatDate(order.createdAt)}
                  </p>
                </Col>
                <Col md={6} className="text-end">
                  <Badge bg={getStatusBadge(order.status)} className="order-status">
                    {order.status.toUpperCase()}
                  </Badge>
                  <Button
                    variant="link"
                    onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
                    className="track-btn"
                  >
                    {expandedOrder === order._id ? 'Hide' : 'Track'} Details
                  </Button>
                </Col>
              </Row>

              {/* Tracking Timeline */}
              <div className="tracking-section mb-4">
                {getTrackingTimeline(order)}
              </div>

              {/* Estimated Delivery */}
              <Row className="estimated-delivery mb-4">
                <Col md={6}>
                  <div className="delivery-info">
                    <FaMapMarkerAlt className="delivery-icon" />
                    <div>
                      <p className="delivery-label">Estimated Delivery</p>
                      <p className="delivery-date">{getEstimatedDelivery(order)}</p>
                    </div>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="payment-info">
                    <p className="payment-label">Payment Method</p>
                    <p className="payment-value">{order.paymentMethod}</p>
                  </div>
                </Col>
              </Row>

              {/* Expandable Details */}
              {expandedOrder === order._id && (
                <div className="order-details-expanded">
                  {/* Order Items */}
                  <div className="order-items">
                    <h6 className="mb-3">📦 Order Items:</h6>
                    {order.items.map((item, idx) => (
                      <div key={idx} className="order-item-row">
                        <div className="item-details">
                          <p className="item-name">{item.productName}</p>
                          <small className="text-muted">Qty: {item.quantity}</small>
                        </div>
                        <p className="item-price">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    ))}
                  </div>

                  {/* Shipping Address */}
                  <div className="shipping-section">
                    <h6 className="mb-3">📍 Shipping Address:</h6>
                    <div className="address-box">
                      <p className="address-name">{order.shippingAddress.name}</p>
                      <p className="address-text">
                        {order.shippingAddress.street}<br />
                        {order.shippingAddress.city}, {order.shippingAddress.state}<br />
                        {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                      </p>
                      <p className="address-phone">Ph: {order.shippingAddress.phone}</p>
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div className="order-summary">
                    <Row>
                      <Col md={6}>
                        <p><strong>Subtotal:</strong></p>
                        <p>{formatPrice(order.totalAmount)}</p>
                      </Col>
                      <Col md={6} className="text-end">
                        <p><strong>Total Amount:</strong></p>
                        <p className="total-amount">{formatPrice(order.finalAmount)}</p>
                      </Col>
                    </Row>
                  </div>
                </div>
              )}
            </Card.Body>
          </Card>
        ))
      ) : (
        <Card>
          <Card.Body className="text-center">
            <p className="text-muted py-5">No orders found. Start shopping now! 🛒</p>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

export default Orders;
