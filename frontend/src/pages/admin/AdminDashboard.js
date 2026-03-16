import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, ProgressBar, Table, Badge, Button, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaBoxOpen, FaShoppingCart, FaChartLine, FaTags, FaArrowUp, FaArrowDown, FaEye, FaEdit, FaTruck, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
// removed framer-motion to avoid missing dependency; using CSS animations instead
import apiClient from '../../services/api';
import Loading from '../../components/common/Loading';
import { formatPrice } from '../../utils/helpers';
import './AdminDashboard.css';

// use Card directly; CSS handles animations

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [orderQuery, setOrderQuery] = useState('');

  useEffect(() => {
    fetchStats();
    fetchRecentOrders();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await apiClient.get('/dashboard/stats');
      setStats(data.stats);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentOrders = async () => {
    try {
      const { data } = await apiClient.get('/orders');
      setOrders(data.orders.slice(0, 10));
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const filteredOrders = orders.filter(o => {
    if (!orderQuery) return true;
    const q = orderQuery.toLowerCase();
    const idMatch = o._id && o._id.toLowerCase().includes(q);
    const nameMatch = o.userId?.name && o.userId.name.toLowerCase().includes(q);
    return idMatch || nameMatch;
  });

  if (loading || !stats) return <Loading />;

  const getStatusBadge = (status) => {
    const statusColors = {
      pending: 'warning',
      confirmed: 'info',
      processing: 'primary',
      shipped: 'info',
      delivered: 'success',
      cancelled: 'danger'
    };
    return statusColors[status] || 'secondary';
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'delivered':
        return <FaCheckCircle />;
      case 'shipped':
        return <FaTruck />;
      case 'cancelled':
        return <FaExclamationCircle />;
      default:
        return <FaShoppingCart />;
    }
  };

  // Calculate order statistics
  const orderStats = {
    delivered: orders.filter(o => o.status === 'delivered').length,
    pending: orders.filter(o => o.status === 'pending').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <Container fluid className="admin-dashboard py-5">
      <div className="dashboard-header mb-5">
        <h1 className="dashboard-title">📊 Admin Dashboard</h1>
        <p className="dashboard-subtitle">Monitor your store performance and manage operations</p>
        <div className="header-buttons">
          <Button as={Link} to="/admin/products" variant="primary" className="btn-action">
            <FaBoxOpen /> Manage Products
          </Button>
          <Button as={Link} to="/admin/orders" variant="outline-primary" className="btn-action">
            <FaShoppingCart /> Manage Orders
          </Button>
        </div>
      </div>

      {/* Stats Cards - Main Metrics */}
      <div className="stats-grid">
        <Row className="mb-5 g-4">
          <Col md={6} lg={3}>
            <Card className="stat-card gradient-primary">
              <Card.Body>
                <div className="stat-header">
                  <h6>Total Products</h6>
                  <div className="stat-icon icon-primary"><FaBoxOpen /></div>
                </div>
                <h2 className="stat-value">{stats.totalProducts}</h2>
                <p className="stat-subtitle">In your catalog</p>
                <div className="stat-progress" style={{ width: Math.min(100, (stats.totalProducts / 500) * 100) + '%' }}></div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={3}>
            <Card className="stat-card gradient-success">
              <Card.Body>
                <div className="stat-header">
                  <h6>Total Stock</h6>
                  <div className="stat-icon icon-success"><FaTags /></div>
                </div>
                <h2 className="stat-value">{stats.totalStock}</h2>
                <p className="stat-subtitle">Units available</p>
                <div className="stat-progress" style={{ width: '75%' }}></div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={3}>
            <Card className="stat-card gradient-warning">
              <Card.Body>
                <div className="stat-header">
                  <h6>⚠️ Low Stock</h6>
                  <div className="stat-icon icon-warning"><FaExclamationCircle /></div>
                </div>
                <h2 className="stat-value">{stats.lowStockProducts}</h2>
                <p className="stat-subtitle">Needs restocking</p>
                <div className="stat-progress" style={{ width: Math.min(100, (stats.lowStockProducts / 50) * 100) + '%' }}></div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={3}>
            <Card className="stat-card gradient-info">
              <Card.Body>
                <div className="stat-header">
                  <h6>Categories</h6>
                  <div className="stat-icon icon-info"><FaChartLine /></div>
                </div>
                <h2 className="stat-value">{stats.categoriesCount}</h2>
                <p className="stat-subtitle">Product types</p>
                <div className="stat-progress" style={{ width: '60%' }}></div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Secondary Stats - Sales & Orders */}
        {(stats.salesThisMonth !== undefined || stats.totalOrders !== undefined) && (
          <Row className="mb-5 g-4">
            {stats.salesThisMonth !== undefined && (
              <Col md={6} lg={3}>
                <Card className="stat-card gradient-revenue">
                  <Card.Body>
                    <div className="stat-header">
                      <h6>Sales This Month</h6>
                      <div className="stat-icon">💰</div>
                    </div>
                    <h2 className="stat-value">{formatPrice(stats.salesThisMonth)}</h2>
                    {stats.salesLastMonth > 0 && (
                      (() => {
                        const diff = stats.salesThisMonth - stats.salesLastMonth;
                        const pct = Math.round((diff / stats.salesLastMonth) * 100);
                        const positive = pct >= 0;
                        return (
                          <div className={`stat-change ${positive ? 'up' : 'down'}`}>
                            {positive ? <FaArrowUp /> : <FaArrowDown />} {Math.abs(pct)}% vs last month
                          </div>
                        );
                      })()
                    )}
                  </Card.Body>
                </Card>
              </Col>
            )}
            {stats.totalOrders !== undefined && (
              <Col md={6} lg={3}>
                <Card className="stat-card gradient-orders">
                  <Card.Body>
                    <div className="stat-header">
                      <h6>Total Orders</h6>
                      <div className="stat-icon">📦</div>
                    </div>
                    <h2 className="stat-value">{stats.totalOrders}</h2>
                    <p className="stat-subtitle">All time sales</p>
                  </Card.Body>
                </Card>
              </Col>
            )}
            <Col md={6} lg={3}>
              <Card className="stat-card gradient-delivered">
                <Card.Body>
                  <div className="stat-header">
                    <h6>Delivered Orders</h6>
                    <div className="stat-icon">✅</div>
                  </div>
                  <h2 className="stat-value">{orderStats.delivered}</h2>
                  <p className="stat-subtitle">Completed orders</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="stat-card gradient-pending">
                <Card.Body>
                  <div className="stat-header">
                    <h6>Pending Orders</h6>
                    <div className="stat-icon">⏳</div>
                  </div>
                  <h2 className="stat-value">{orderStats.pending}</h2>
                  <p className="stat-subtitle">Awaiting processing</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </div>

      {/* Recent Orders Section */}
      <div className="recent-orders-section">
        <Row>
          <Col>
            <Card className="recent-orders-card">
              <Card.Header className="card-header-custom">
                <div className="header-title-group">
                  <h5>📋 Recent Orders</h5>
                  <span className="order-count">Showing {filteredOrders.length} of {orders.length}</span>
                </div>
              </Card.Header>
              <Card.Body>
                <div className="orders-toolbar">
                  <Form.Control
                    placeholder="🔍 Search by order ID or customer name"
                    className="orders-search"
                    value={orderQuery}
                    onChange={e => setOrderQuery(e.target.value)}
                  />
                </div>

                {filteredOrders.length > 0 ? (
                  <div className="orders-table-wrapper">
                    <Table hover responsive className="orders-table">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Customer</th>
                          <th>Amount</th>
                          <th>Status</th>
                          <th>Date</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredOrders.map(order => (
                          <tr key={order._id} className="order-row">
                            <td className="order-id-cell">
                              <span className="order-badge">{order._id.slice(-8)}</span>
                            </td>
                            <td>
                              <strong>{order.userId?.name}</strong>
                            </td>
                            <td className="order-amount">
                              <strong>{formatPrice(order.finalAmount)}</strong>
                            </td>
                            <td>
                              <Badge bg={getStatusBadge(order.status)} className="status-badge">
                                {getStatusIcon(order.status)} {order.status.toUpperCase()}
                              </Badge>
                            </td>
                            <td>
                              <small>{new Date(order.createdAt).toLocaleDateString()}</small>
                            </td>
                            <td>
                              <div className="action-buttons">
                                <Button size="sm" variant="outline-primary" title="View Details" className="action-btn">
                                  <FaEye />
                                </Button>
                                <Button size="sm" variant="outline-info" title="Edit" className="action-btn">
                                  <FaEdit />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                ) : (
                  <div className="empty-state">
                    <p className="text-muted">No orders found matching your search</p>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>
    </Container>
  );
};

export default AdminDashboard;
