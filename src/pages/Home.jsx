import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react';
import { getProducts } from '../services/api';
import ProductCard from '../components/UI/ProductCard';
import Loader from '../components/UI/Loader';
import { motion } from 'framer-motion';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await getProducts();
        // Just take the first 4 for featured
        setFeaturedProducts(data.slice(0, 4));
      } catch (error) {
        console.error("Failed to fetch featured products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="hero-section mb-5 overflow-hidden">
        <Container>
          <Row className="align-items-center gy-5">
            <Col lg={6} className="text-center text-lg-start">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="display-3 fw-bold mb-4">
                  Elevate Your Style with <span className="text-light">ZenStore</span>
                </h1>
                <p className="lead mb-5 opacity-75">
                  Discover curated collections from the world's best brands. 
                  Experience premium quality and effortless shopping.
                </p>
                <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
                  <Button as={Link} to="/products" variant="light" size="lg" className="fw-bold px-4 rounded-pill">
                    Shop Now <ArrowRight size={20} className="ms-2" />
                  </Button>
                  <Button variant="outline-light" size="lg" className="fw-bold px-4 rounded-pill">
                    Learn More
                  </Button>
                </div>
              </motion.div>
            </Col>
            <Col lg={6} className="position-relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1 }}
                className="text-center"
              >
                <img 
                  src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop" 
                  alt="Hero" 
                  className="img-fluid rounded-4 shadow-lg"
                  style={{ maxHeight: '450px', objectFit: 'cover' }}
                />
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features */}
      <Container className="mb-5">
        <Row className="gy-4 text-center">
          <Col md={4}>
            <div className="p-4 rounded-4 bg-white shadow-sm h-100">
              <div className="mb-3 text-primary"><Zap size={32} /></div>
              <h5 className="fw-bold">Fast Delivery</h5>
              <p className="text-muted small mb-0">Get your items delivered within 24-48 hours with our premium shipping.</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="p-4 rounded-4 bg-white shadow-sm h-100">
              <div className="mb-3 text-primary"><Shield size={32} /></div>
              <h5 className="fw-bold">Secure Payment</h5>
              <p className="text-muted small mb-0">Your transactions are protected by industry-leading security protocols.</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="p-4 rounded-4 bg-white shadow-sm h-100">
              <div className="mb-3 text-primary"><Truck size={32} /></div>
              <h5 className="fw-bold">Free Returns</h5>
              <p className="text-muted small mb-0">Not satisfied? Return any item within 30 days for a full refund.</p>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Featured Products */}
      <Container className="mb-5 py-5">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <h2 className="fw-bold mb-1">Featured Products</h2>
            <p className="text-muted">Our most popular items this week</p>
          </div>
          <Link to="/products" className="text-decoration-none fw-bold">View All</Link>
        </div>
        
        {loading ? (
          <Loader />
        ) : (
          <Row className="g-4">
            {featuredProducts.map(product => (
              <Col key={product.id} lg={3} md={6}>
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Home;
