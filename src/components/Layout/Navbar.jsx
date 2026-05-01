import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Navbar, Nav, NavDropdown, Container, Badge } from 'react-bootstrap';
import { ShoppingCart, Store } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const AppNavbar = () => {
  const { cartCount } = useCart();

  return (
    <Navbar expand="lg" sticky="top" className="navbar-custom py-3">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center fw-bold fs-4">
          <Store className="me-2 text-primary" size={28} />
          <span className="bg-clip-text text-transparent bg-primary-gradient">ZenStore</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={NavLink} to="/" className="mx-2">Home</Nav.Link>
            
            <NavDropdown title="Shop" id="shop-dropdown" className="mx-2">
              <NavDropdown.Item as={NavLink} to="/products">All Products</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={NavLink} to="/featured">Featured</NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to="/new-arrivals">New Arrivals</NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to="/discounts">Discounts</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link as={NavLink} to="/about" className="mx-2">About</Nav.Link>
            <Nav.Link as={NavLink} to="/blog" className="mx-2">Blog</Nav.Link>
            <Nav.Link as={Link} to="/cart" className="ms-lg-4 position-relative btn-primary-custom d-flex align-items-center">
              <ShoppingCart size={20} className="me-2" />
              Cart
              {cartCount > 0 && (
                <Badge pill className="cart-badge">
                  {cartCount}
                </Badge>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
