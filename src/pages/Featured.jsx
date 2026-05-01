import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { getProducts } from '../services/api';
import ProductGrid from '../components/UI/ProductGrid';
import { Star } from 'lucide-react';

const Featured = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await getProducts();
        // Filter products with rating > 4.2
        const featured = data.filter(p => p.rating && p.rating.rate > 4.2);
        setProducts(featured);
      } catch (error) {
        console.error("Error fetching featured products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="py-5 fade-in">
      <Container>
        <div className="mb-5 text-center">
          <div className="d-inline-flex align-items-center justify-content-center bg-warning-subtle text-warning p-3 rounded-circle mb-3">
            <Star size={32} fill="currentColor" />
          </div>
          <h1 className="fw-bold">Featured Collection</h1>
          <p className="text-muted lead">Our top-rated products loved by the community.</p>
        </div>
        <ProductGrid products={products} loading={loading} />
      </Container>
    </div>
  );
};

export default Featured;
