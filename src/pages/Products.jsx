import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Badge } from 'react-bootstrap';
import { getProducts, getCategories, getProductsByCategory } from '../services/api';
import ProductCard from '../components/UI/ProductCard';
import Loader from '../components/UI/Loader';
import { Search, Filter } from 'lucide-react';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          getProducts(),
          getCategories()
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Error fetching data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  useEffect(() => {
    const filterByCategory = async () => {
      setLoading(true);
      try {
        if (selectedCategory === 'all') {
          const data = await getProducts();
          setProducts(data);
        } else {
          const data = await getProductsByCategory(selectedCategory);
          setProducts(data);
        }
      } catch (error) {
        console.error("Error filtering products", error);
      } finally {
        setLoading(false);
      }
    };
    if (selectedCategory !== 'all') {
      filterByCategory();
    }
  }, [selectedCategory]);

  const filteredProducts = products.filter(product => 
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-5 fade-in">
      <Container>
        <Row className="mb-5 align-items-center">
          <Col lg={4}>
            <h2 className="fw-bold mb-0">Our Products</h2>
            <p className="text-muted small">Showing {filteredProducts.length} results</p>
          </Col>
          <Col lg={8}>
            <Row className="g-3 justify-content-lg-end">
              <Col md={6} lg={5}>
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0">
                    <Search size={18} className="text-muted" />
                  </span>
                  <input 
                    type="text" 
                    className="form-control border-start-0" 
                    placeholder="Search products..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </Col>
              <Col md={6} lg={4}>
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0">
                    <Filter size={18} className="text-muted" />
                  </span>
                  <Form.Select 
                    className="border-start-0"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    <option value="all">All Categories</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                    ))}
                  </Form.Select>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>

        {loading ? (
          <Loader />
        ) : (
          <Row className="g-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <Col key={product.id} lg={3} md={6}>
                  <ProductCard product={product} />
                </Col>
              ))
            ) : (
              <Col xs={12} className="text-center py-5">
                <div className="bg-light p-5 rounded-4">
                  <h4>No products found</h4>
                  <p className="text-muted">Try adjusting your search or filter</p>
                </div>
              </Col>
            )}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Products;
