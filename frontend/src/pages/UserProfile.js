import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Tab, Tabs, Form, Button, Card, Alert, Badge } from 'react-bootstrap';
import apiClient from '../services/api';
import Loading from '../components/common/Loading';
import { useAuth } from '../context/AuthContext';
import { formatPrice, formatDate } from '../utils/helpers';
import './UserProfile.css';

const UserProfile = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [orders, setOrders] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: ''
  });
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  useEffect(() => {
    fetchUserData();
    fetchOrders();
  }, []);

  const fetchUserData = async () => {
    try {
      const { data } = await apiClient.get('/auth/profile');
      setFormData({
        name: data.user.name || '',
        phone: data.user.phone || '',
        street: data.user.address?.street || '',
        city: data.user.address?.city || '',
        state: data.user.address?.state || '',
        postalCode: data.user.address?.postalCode || '',
        country: data.user.address?.country || ''
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const { data } = await apiClient.get('/orders/user/orders');
      setOrders(data.orders || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      setSaving(true);
      const { data } = await apiClient.put('/auth/profile', {
        name: formData.name,
        phone: formData.phone,
        address: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          postalCode: formData.postalCode,
          country: formData.country
        }
      });

      if (data.success) {
        updateUser(data.user);
        setMessage('Profile updated successfully!');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error updating profile');
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMessage('');

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }

    try {
      setSaving(true);
      const { data } = await apiClient.put('/auth/change-password', passwordData);

      if (data.success) {
        setMessage('Password changed successfully!');
        setPasswordData({
          oldPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error changing password');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <Container className="profile-container py-5">
      <Row>
        <Col md={3} className="mb-4">
          <Card className="profile-card">
            <Card.Body className="text-center">
              <div className="profile-avatar">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <h3>{user?.name}</h3>
              <p className="text-muted">{user?.email}</p>
              <Badge bg={user?.role === 'admin' ? 'danger' : 'success'}>
                {user?.role?.toUpperCase()}
              </Badge>
            </Card.Body>
          </Card>
        </Col>

        <Col md={9}>
          {message && (
            <Alert
              variant={message.includes('Error') ? 'danger' : 'success'}
              dismissible
              onClose={() => setMessage('')}
              className="mb-4"
            >
              {message}
            </Alert>
          )}

          <Tabs defaultActiveKey="profile" className="profile-tabs mb-4">
            {/* Profile Tab */}
            <Tab eventKey="profile" title="Profile Information">
              <Card className="tab-card">
                <Card.Body>
                  <Form onSubmit={handleUpdateProfile}>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleProfileChange}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Phone</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleProfileChange}
                      />
                    </Form.Group>

                    <h5 className="mt-4 mb-3">Address</h5>

                    <Form.Group className="mb-3">
                      <Form.Label>Street</Form.Label>
                      <Form.Control
                        type="text"
                        name="street"
                        value={formData.street}
                        onChange={handleProfileChange}
                      />
                    </Form.Group>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>City</Form.Label>
                          <Form.Control
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleProfileChange}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>State</Form.Label>
                          <Form.Control
                            type="text"
                            name="state"
                            value={formData.state}
                            onChange={handleProfileChange}
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Postal Code</Form.Label>
                          <Form.Control
                            type="text"
                            name="postalCode"
                            value={formData.postalCode}
                            onChange={handleProfileChange}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Country</Form.Label>
                          <Form.Control
                            as="select"
                            name="country"
                            value={formData.country}
                            onChange={handleProfileChange}
                          >
                            <option value="">Select Country</option>
                            <option>India</option>
                            <option>Other</option>
                          </Form.Control>
                        </Form.Group>
                      </Col>
                    </Row>

                    <Button
                      variant="success"
                      type="submit"
                      disabled={saving}
                    >
                      {saving ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Tab>

            {/* Password Tab */}
            <Tab eventKey="password" title="Change Password">
              <Card className="tab-card">
                <Card.Body>
                  <Form onSubmit={handleChangePassword}>
                    <Form.Group className="mb-3">
                      <Form.Label>Old Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="oldPassword"
                        value={passwordData.oldPassword}
                        onChange={handlePasswordChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>New Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Confirm Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="confirmPassword"
                        value={passwordData.confirmPassword}
                        onChange={handlePasswordChange}
                        required
                      />
                    </Form.Group>

                    <Button
                      variant="success"
                      type="submit"
                      disabled={saving}
                    >
                      {saving ? 'Changing...' : 'Change Password'}
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Tab>

            {/* Orders Tab */}
            <Tab eventKey="orders" title={`Orders (${orders.length})`}>
              <Card className="tab-card">
                <Card.Body>
                  {orders.length > 0 ? (
                    <div className="orders-list">
                      {orders.map(order => (
                        <Card key={order._id} className="order-item mb-3">
                          <Card.Body>
                            <Row>
                              <Col md={3}>
                                <p className="label">Order ID</p>
                                <p className="value">{order._id}</p>
                              </Col>
                              <Col md={3}>
                                <p className="label">Date</p>
                                <p className="value">{formatDate(order.createdAt)}</p>
                              </Col>
                              <Col md={3}>
                                <p className="label">Total</p>
                                <p className="value">{formatPrice(order.finalAmount)}</p>
                              </Col>
                              <Col md={3}>
                                <p className="label">Status</p>
                                <Badge bg={order.status === 'delivered' ? 'success' : 'warning'}>
                                  {order.status.toUpperCase()}
                                </Badge>
                              </Col>
                            </Row>
                          </Card.Body>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted">No orders yet</p>
                  )}
                </Card.Body>
              </Card>
            </Tab>
          </Tabs>
        </Col>
      </Row>
    </Container>
  );
};

export default UserProfile;
