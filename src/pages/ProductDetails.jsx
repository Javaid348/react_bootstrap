import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Badge } from 'react-bootstrap';
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Truck } from 'lucide-react';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import Loader from '../components/UI/Loader';
import { motion } from 'framer-motion';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <Loader />;
  if (!product) return (
    <Container className="py-5 text-center">
      <h3>Product not found</h3>
      <Button as={Link} to="/products" variant="primary" className="mt-3">Back to Products</Button>
    </Container>
  );

  return (
    <Container className="py-5 fade-in">
      <Button 
        variant="link" 
        className="text-decoration-none text-muted mb-4 p-0 d-flex align-items-center"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={18} className="me-2" /> Back
      </Button>

      <Row className="gy-5">
        <Col lg={6}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-5 rounded-4 text-center shadow-sm"
          >
            <img 
              src={product.image} 
              alt={product.title} 
              className="img-fluid" 
              style={{ maxHeight: '400px', objectFit: 'contain' }}
            />
          </motion.div>
        </Col>
        <Col lg={6}>
          <div className="ps-lg-4">
            <Badge bg="primary-subtle" className="text-primary border border-primary-subtle mb-3 px-3 py-2 rounded-pill">
              {product.category.toUpperCase()}
            </Badge>
            <h1 className="fw-bold mb-3">{product.title}</h1>
            
            <div className="d-flex align-items-center gap-2 mb-4">
              <div className="text-warning d-flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < Math.round(product.rating?.rate) ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-muted small">
                {product.rating?.rate} ({product.rating?.count} reviews)
              </span>
            </div>

            <h2 className="fw-bold text-primary mb-4">${product.price.toFixed(2)}</h2>
            
            <p className="text-muted mb-5 leading-relaxed">
              {product.description}
            </p>

            <div className="d-grid gap-3 mb-5">
              <Button 
                className="btn-primary-custom py-3 fw-bold fs-5 shadow-sm"
                onClick={() => addToCart(product)}
              >
                <ShoppingCart size={22} className="me-3" />
                Add to Cart
              </Button>
            </div>

            <div className="p-4 bg-light rounded-4">
              <div className="d-flex gap-3 mb-3">
                <div className="text-primary"><Truck size={24} /></div>
                <div>
                  <h6 className="fw-bold mb-1">Free Delivery</h6>
                  <p className="text-muted small mb-0">Enter your postal code for delivery availability.</p>
                </div>
              </div>
              <div className="d-flex gap-3">
                <div className="text-primary"><ShieldCheck size={24} /></div>
                <div>
                  <h6 className="fw-bold mb-1">Authentic Product</h6>
                  <p className="text-muted small mb-0">100% genuine items sourced directly from manufacturers.</p>
                </div>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetails;
