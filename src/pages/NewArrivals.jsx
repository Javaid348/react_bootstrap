import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { getProducts } from '../services/api';
import ProductGrid from '../components/UI/ProductGrid';
import { Sparkles } from 'lucide-react';

const NewArrivals = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNew = async () => {
      try {
        const data = await getProducts();
        // Since API doesn't have dates, we'll take the last 8 as "new"
        const newItems = data.slice(-8).reverse();
        setProducts(newItems);
      } catch (error) {
        console.error("Error fetching new arrivals", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNew();
  }, []);

  return (
    <div className="py-5 fade-in">
      <Container>
        <div className="mb-5 text-center">
          <div className="d-inline-flex align-items-center justify-content-center bg-primary-subtle text-primary p-3 rounded-circle mb-3">
            <Sparkles size={32} />
          </div>
          <h1 className="fw-bold">New Arrivals</h1>
          <p className="text-muted lead">The latest trends and fresh additions to our store.</p>
        </div>
        <ProductGrid products={products} loading={loading} />
      </Container>
    </div>
  );
};

export default NewArrivals;
