import React from 'react';
import { Row, Col } from 'react-bootstrap';
import ProductCard from './ProductCard';
import Loader from './Loader';

const ProductGrid = ({ products, loading, emptyMessage = "No products found" }) => {
  if (loading) return <Loader />;

  return (
    <Row className="g-4">
      {products.length > 0 ? (
        products.map(product => (
          <Col key={product.id} lg={3} md={6}>
            <ProductCard product={product} />
          </Col>
        ))
      ) : (
        <Col xs={12} className="text-center py-5">
          <div className="bg-light p-5 rounded-4">
            <h4>{emptyMessage}</h4>
            <p className="text-muted">Try checking back later or explore other categories.</p>
          </div>
        </Col>
      )}
    </Row>
  );
};

export default ProductGrid;
