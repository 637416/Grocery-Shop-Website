import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Table, Button, Modal, Form, Alert, Badge } from 'react-bootstrap';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import apiClient from '../../services/api';
import Loading from '../../components/common/Loading';
import { formatPrice, getImageUrl } from '../../utils/helpers';
import './ProductManagement.css';

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [message, setMessage] = useState('');
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    _id: null,
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    discount: '',
    image: null
  });

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data } = await apiClient.get('/products', { params: { limit: 100 } });
      setProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
      setMessage('Error loading products');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const { data } = await apiClient.get('/products/categories');
      setCategories(data.categories);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleAddProduct = () => {
    setIsEdit(false);
    setFormData({
      _id: null,
      name: '',
      description: '',
      price: '',
      category: '',
      stock: '',
      discount: '',
      image: null
    });
    setShowModal(true);
  };

  const handleEditProduct = (product) => {
    setIsEdit(true);
    setFormData({
      _id: product._id,
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      stock: product.stock,
      discount: product.discount,
      image: null
    });
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setFormData(prev => ({ ...prev, image: files?.[0] || null }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        if (key !== '_id' && key !== 'image' && formData[key]) {
          data.append(key, formData[key]);
        }
      });
      if (formData.image) {
        data.append('image', formData.image);
      }

      if (isEdit) {
        await apiClient.put(`/products/${formData._id}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setMessage('Product updated successfully!');
      } else {
        await apiClient.post('/products', data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setMessage('Product added successfully!');
      }

      setShowModal(false);
      fetchProducts();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error saving product');
    }
  };

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await apiClient.delete(`/products/${productId}`);
        setMessage('Product deleted successfully!');
        fetchProducts();
        setTimeout(() => setMessage(''), 3000);
      } catch (error) {
        setMessage(error.response?.data?.message || 'Error deleting product');
      }
    }
  };

  if (loading) return <Loading />;

  return (
    <Container fluid className="product-management py-4">
      <Row className="mb-4">
        <Col>
          <h2>Product Management</h2>
        </Col>
        <Col md={3} className="text-end">
          <Button variant="success" onClick={handleAddProduct}>
            <FaPlus className="me-2" />
            Add New Product
          </Button>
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

      {/* Products Table */}
      <div className="table-responsive">
        <Table hover className="products-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Discount</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id}>
                <td>
                  <div className="product-name-cell">
                    <img src={getImageUrl(product.image)} alt={product.name} />
                    {product.name}
                  </div>
                </td>
                <td>{product.category}</td>
                <td className="price-cell">{formatPrice(product.price)}</td>
                <td>
                  <Badge bg={product.stock > 10 ? 'success' : 'warning'}>
                    {product.stock}
                  </Badge>
                </td>
                <td>{product.discount}%</td>
                <td>{'⭐'.repeat(Math.round(product.rating))}</td>
                <td>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => handleEditProduct(product)}
                    className="me-2"
                  >
                    <FaEdit />
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleDelete(product._id)}
                  >
                    <FaTrash />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {/* Product Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {isEdit ? 'Edit Product' : 'Add New Product'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Product Name *</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={formData.description}
                onChange={handleChange}
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Price *</Form.Label>
                  <Form.Control
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    min="0"
                    step="0.01"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Category *</Form.Label>
                  <Form.Control
                    as="select"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </Form.Control>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Stock *</Form.Label>
                  <Form.Control
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    required
                    min="0"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Discount (%)</Form.Label>
                  <Form.Control
                    type="number"
                    name="discount"
                    value={formData.discount}
                    onChange={handleChange}
                    min="0"
                    max="100"
                  />
                </Form.Group>
              </Col>
            </Row>

            {!isEdit && (
              <Form.Group className="mb-3">
                <Form.Label>Product Image *</Form.Label>
                <Form.Control
                  type="file"
                  name="image"
                  onChange={handleChange}
                  accept="image/*"
                  required={!isEdit}
                />
              </Form.Group>
            )}

            {isEdit && (
              <Form.Group className="mb-3">
                <Form.Label>Update Product Image (Optional)</Form.Label>
                <Form.Control
                  type="file"
                  name="image"
                  onChange={handleChange}
                  accept="image/*"
                />
              </Form.Group>
            )}

            <div className="d-flex gap-2">
              <Button variant="success" type="submit">
                {isEdit ? 'Update Product' : 'Add Product'}
              </Button>
              <Button variant="secondary" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default ProductManagement;
