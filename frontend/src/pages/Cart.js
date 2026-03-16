import React from 'react';
import { Container, Row, Col, Button, Table, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { formatPrice, getImageUrl } from '../utils/helpers';
import './Cart.css';

const Cart = () => {
  const { cart, cartTotal, removeFromCart, updateQuantity, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <Container className="cart-container py-5">
        <Row>
          <Col md={8} className="mx-auto text-center">
            <h2 className="mb-4">Your Cart is Empty</h2>
            <p className="mb-4 text-muted">Add some products to your cart to get started!</p>
            <Link to="/products" className="btn btn-success btn-lg">
              Continue Shopping
            </Link>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container className="cart-container py-5">
      <Row>
        <Col md={8}>
          <h2 className="mb-4">Shopping Cart</h2>

          <div className="cart-items">
            <div className="cart-header">
              <div className="col-product">Product</div>
              <div className="col-price">Price</div>
              <div className="col-qty">Quantity</div>
              <div className="col-total">Total</div>
              <div className="col-action">Action</div>
            </div>

            {cart.map(item => (
              <div key={item._id} className="cart-item">
                <div className="col-product">
                  <img src={getImageUrl(item.image)} alt={item.name} />
                  <Link to={`/product/${item._id}`} className="product-name">
                    {item.name}
                  </Link>
                </div>

                <div className="col-price">{formatPrice(item.price)}</div>

                <div className="col-qty">
                  <div className="qty-controls">
                    <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>
                      <FaMinus />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>
                      <FaPlus />
                    </button>
                  </div>
                </div>

                <div className="col-total">
                  {formatPrice(item.price * item.quantity)}
                </div>

                <div className="col-action">
                  <button
                    className="btn-delete"
                    onClick={() => removeFromCart(item._id)}
                    title="Remove from cart"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="continue-shopping mt-4">
            <Link to="/products" className="btn btn-outline-success">
              ← Continue Shopping
            </Link>
            <button className="btn btn-outline-danger float-end" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </Col>

        <Col md={4}>
          <div className="cart-summary">
            <h3 className="summary-title">Order Summary</h3>

            <div className="summary-item">
              <span>Subtotal:</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>

            <div className="summary-item">
              <span>Shipping:</span>
              <span className="shipping-free">FREE</span>
            </div>

            <div className="summary-item">
              <span>Tax (0%):</span>
              <span>₹0</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-item total">
              <span>Total:</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>

            <Link to="/checkout" className="btn btn-success btn-lg w-100 mt-4">
              Proceed to Checkout
            </Link>

            <Link to="/products" className="btn btn-outline-secondary w-100 mt-2">
              Continue Shopping
            </Link>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;
