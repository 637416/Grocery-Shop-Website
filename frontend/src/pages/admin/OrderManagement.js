import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Table, Badge, Button, Modal, Form, Alert } from 'react-bootstrap';
import apiClient from '../../services/api';
import Loading from '../../components/common/Loading';
import { formatPrice, formatDate } from '../../utils/helpers';
import './OrderManagement.css';

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const { data } = await apiClient.get('/orders', { params: { limit: 100 } });
      setOrders(data.orders);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setMessage('Error loading orders');
    } finally {
      setLoading(false);
    }
  };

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

  const handleUpdateStatus = (order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setShowStatusModal(true);
  };

  const handleStatusUpdate = async () => {
    if (!newStatus) return;

    try {
      await apiClient.put(`/orders/${selectedOrder._id}/status`, {
        status: newStatus
      });

      setMessage('Order status updated successfully!');
      setShowStatusModal(false);
      fetchOrders();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error updating order status');
    }
  };

  if (loading) return <Loading />;

  return (
    <Container fluid className="order-management py-4">
      <Row className="mb-4">
        <Col>
          <h2>Order Management</h2>
        </Col>
      </Row>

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

      {/* Orders Table */}
      <div className="table-responsive">
        <Table hover className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Total Amount</th>
              <th>Items</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order._id}>
                <td className="order-id">{order._id.slice(-8)}</td>
                <td>
                  <div className="customer-info">
                    {order.userId?.name}
                    <br />
                    <small className="text-muted">{order.userId?.email}</small>
                  </div>
                </td>
                <td className="amount-cell">{formatPrice(order.finalAmount)}</td>
                <td>{order.items.length} items</td>
                <td>
                  <Badge bg={getStatusBadge(order.status)}>
                    {order.status.toUpperCase()}
                  </Badge>
                </td>
                <td>{formatDate(order.createdAt)}</td>
                <td>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => handleUpdateStatus(order)}
                  >
                    Update Status
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {/* Status Update Modal */}
      <Modal show={showStatusModal} onHide={() => setShowStatusModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Update Order Status</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedOrder && (
            <>
              <p>
                <strong>Order ID:</strong> {selectedOrder._id.slice(-8)}
              </p>
              <p>
                <strong>Customer:</strong> {selectedOrder.userId?.name}
              </p>
              <p>
                <strong>Current Status:</strong> {selectedOrder.status}
              </p>

              <Form.Group>
                <Form.Label>New Status</Form.Label>
                <Form.Select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </Form.Select>
              </Form.Group>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowStatusModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleStatusUpdate}>
            Update Status
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default OrderManagement;
