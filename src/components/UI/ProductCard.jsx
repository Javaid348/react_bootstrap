import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="product-card h-100 position-relative">
        {product.hasDiscount && (
          <Badge bg="danger" className="position-absolute top-0 start-0 m-3 z-3">
            SALE
          </Badge>
        )}
        <Link to={`/product/${product.id}`} className="text-decoration-none">
          <div className="product-image-container">
            <Card.Img variant="top" src={product.image} className="product-image" />
          </div>
        </Link>
        <Card.Body className="d-flex flex-column">
          <Card.Subtitle className="mb-2 text-muted small text-uppercase">
            {product.category}
          </Card.Subtitle>
          <Card.Title className="fs-6 fw-bold mb-3 text-dark text-truncate">
            {product.title}
          </Card.Title>
          <div className="mt-auto">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="d-flex flex-column">
                <span className="fs-5 fw-bold text-primary">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-muted small text-decoration-line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              <div className="d-flex gap-1 text-warning">
                ★ <span className="text-muted small">({product.rating?.count})</span>
              </div>
            </div>
            <div className="d-flex gap-2">
              <Button 
                className="btn-primary-custom w-100 d-flex align-items-center justify-content-center"
                onClick={() => addToCart(product)}
              >
                <ShoppingCart size={18} className="me-2" />
                Add
              </Button>
              <Link to={`/product/${product.id}`} className="btn btn-outline-light border text-dark d-flex align-items-center">
                <Eye size={18} />
              </Link>
            </div>
          </div>
        </Card.Body>
      </Card>
    </motion.div>
  );
};

export default ProductCard;
