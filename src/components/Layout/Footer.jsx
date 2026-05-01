import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { MessageCircle, Share2, Camera, Code } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white py-5 mt-auto border-top">
      <Container>
        <Row className="gy-4">
          <Col lg={4} md={12}>
            <h5 className="fw-bold mb-3">ZenStore</h5>
            <p className="text-muted">
              Bringing you the finest selection of products with a seamless shopping experience. 
              Quality and customer satisfaction are our top priorities.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-muted"><MessageCircle size={20} /></a>
              <a href="#" className="text-muted"><Share2 size={20} /></a>
              <a href="#" className="text-muted"><Camera size={20} /></a>
              <a href="#" className="text-muted"><Code size={20} /></a>
            </div>
          </Col>
          <Col lg={2} md={4} xs={6}>
            <h6 className="fw-bold mb-3">Shop</h6>
            <ul className="list-unstyled text-muted">
              <li><Link to="/products" className="text-muted text-decoration-none">All Products</Link></li>
              <li><Link to="/featured" className="text-muted text-decoration-none">Featured</Link></li>
              <li><Link to="/new-arrivals" className="text-muted text-decoration-none">New Arrivals</Link></li>
              <li><Link to="/discounts" className="text-muted text-decoration-none">Discounts</Link></li>
            </ul>
          </Col>
          <Col lg={2} md={4} xs={6}>
            <h6 className="fw-bold mb-3">Company</h6>
            <ul className="list-unstyled text-muted">
              <li><Link to="/about" className="text-muted text-decoration-none">About Us</Link></li>
              <li><Link to="/careers" className="text-muted text-decoration-none">Careers</Link></li>
              <li><Link to="/contact" className="text-muted text-decoration-none">Contact</Link></li>
              <li><Link to="/blog" className="text-muted text-decoration-none">Blog</Link></li>
            </ul>
          </Col>
          <Col lg={4} md={4}>
            <h6 className="fw-bold mb-3">Newsletter</h6>
            <p className="text-muted small">Subscribe to get special offers and once-in-a-lifetime deals.</p>
            <div className="input-group mb-3">
              <input type="text" className="form-control border-end-0" placeholder="Email address" />
              <button className="btn btn-primary-custom" type="button">Join</button>
            </div>
          </Col>
        </Row>
        <hr className="my-4 text-muted" />
        <div className="text-center text-muted small">
          © {new Date().getFullYear()} ZenStore. All rights reserved.
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
