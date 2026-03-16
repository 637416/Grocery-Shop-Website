import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { FaShoppingCart, FaUser, FaSignOutAlt, FaHome, FaBox, FaHeart, FaClipboardList } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const { user, logout, isAdmin } = useAuth();
  const { getCartItemCount } = useCart();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header-section">
      <Navbar bg="light" expand="lg" sticky="top" className="navbar-custom">
        <Container>
          <Navbar.Brand as={Link} to="/" className="brand-logo">
            Grocery Shop
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center gap-3">
              <Nav.Link as={Link} to="/" className="nav-link-custom">
                <FaHome /> Home
              </Nav.Link>
              <Nav.Link as={Link} to="/products" className="nav-link-custom">
                <FaBox /> Products
              </Nav.Link>

              {user ? (
                <>
                  <Nav.Link as={Link} to="/wishlist" className="nav-link-custom">
                    <FaHeart /> Wishlist
                  </Nav.Link>
                  <Nav.Link as={Link} to="/orders" className="nav-link-custom">
                    <FaClipboardList /> Orders
                  </Nav.Link>
                  <Nav.Link as={Link} to="/cart" className="nav-link-custom cart-link">
                    <FaShoppingCart /> Cart
                    {getCartItemCount() > 0 && (
                      <Badge bg="danger" className="ms-1">
                        {getCartItemCount()}
                      </Badge>
                    )}
                  </Nav.Link>

                  {isAdmin && (
                    <Nav.Link as={Link} to="/admin/dashboard" className="nav-link-custom admin-link">
                      Admin
                    </Nav.Link>
                  )}

                  <div className="user-menu">
                    <Nav.Link as={Link} to="/profile" className="nav-link-custom user-profile">
                      <FaUser /> {user.name.split(' ')[0]}
                    </Nav.Link>
                    <button className="btn btn-sm logout-btn" onClick={handleLogout}>
                      <FaSignOutAlt /> Logout
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Nav.Link as={Link} to="/login" className="nav-link-custom">
                    Login
                  </Nav.Link>
                  <Nav.Link as={Link} to="/register" className="btn btn-sm btn-success">
                    Register
                  </Nav.Link>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
