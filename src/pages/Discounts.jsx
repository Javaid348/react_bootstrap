import React, { useState, useEffect } from 'react';
import { Container, Badge } from 'react-bootstrap';
import { getProducts } from '../services/api';
import { Tag } from 'lucide-react';
import ProductGrid from '../components/UI/ProductGrid';

const Discounts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDiscounts = async () => {
      try {
        const data = await getProducts();
        // Simulate discounts for even IDs
        const discounted = data.map(p => {
          if (p.id % 2 === 0) {
            return { ...p, originalPrice: p.price * 1.25, hasDiscount: true };
          }
          return p;
        }).filter(p => p.hasDiscount);
        
        setProducts(discounted);
      } catch (error) {
        console.error("Error fetching discounts", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDiscounts();
  }, []);

  return (
    <div className="py-5 fade-in">
      <Container>
        <div className="mb-5 text-center">
          <div className="d-inline-flex align-items-center justify-content-center bg-danger-subtle text-danger p-3 rounded-circle mb-3">
            <Tag size={32} />
          </div>
          <h1 className="fw-bold">Special Offers</h1>
          <p className="text-muted lead">Limited time deals on your favorite items. Save up to 25%!</p>
        </div>
        <ProductGrid products={products} loading={loading} />
      </Container>
    </div>
  );
};

export default Discounts;
