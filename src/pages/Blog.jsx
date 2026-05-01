import React from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { Clock, User, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const articles = [
  {
    id: 1,
    title: 'Top 10 E-commerce Trends for 2024',
    excerpt: 'Discover how AI and social commerce are reshaping the way we shop online.',
    category: 'Trends',
    author: 'Alex River',
    date: 'Oct 12, 2024',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Sustainability in Fashion: Why it Matters',
    excerpt: 'Learn about our commitment to eco-friendly brands and ethical manufacturing.',
    category: 'Ethics',
    author: 'Sarah Green',
    date: 'Oct 10, 2024',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Building a Minimalist Wardrobe',
    excerpt: 'How to choose quality over quantity and create a versatile style.',
    category: 'Lifestyle',
    author: 'Emma Stone',
    date: 'Oct 05, 2024',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=2005&auto=format&fit=crop'
  },
  {
    id: 4,
    title: 'The Future of Remote Work Culture',
    excerpt: 'Insights from our team on building a productive remote environment.',
    category: 'Culture',
    author: 'Mike Ross',
    date: 'Sep 28, 2024',
    readTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1974&auto=format&fit=crop'
  }
];

const Blog = () => {
  return (
    <div className="py-5 fade-in">
      <Container className="mb-5">
        <Row className="justify-content-center text-center">
          <Col lg={8}>
            <h1 className="display-3 fw-bold mb-3">The Zen <span className="text-primary">Blog</span></h1>
            <p className="lead text-muted mb-5">
              Insights, trends, and stories from the world of commerce and beyond.
            </p>
          </Col>
        </Row>
      </Container>

      <Container>
        <Row className="g-4">
          {articles.map((article, idx) => (
            <Col key={article.id} lg={idx === 0 ? 12 : 6}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Card className={`border-0 shadow-sm rounded-4 overflow-hidden h-100 ${idx === 0 ? 'flex-lg-row' : ''}`}>
                  <div className={idx === 0 ? 'col-lg-7 p-0' : 'p-0'}>
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="img-fluid w-100 h-100" 
                      style={{ objectFit: 'cover', minHeight: idx === 0 ? '400px' : '250px' }}
                    />
                  </div>
                  <Card.Body className={`p-4 p-lg-5 d-flex flex-column ${idx === 0 ? 'col-lg-5' : ''}`}>
                    <Badge bg="primary-subtle" className="text-primary mb-3 align-self-start px-3 py-2 rounded-pill">
                      {article.category}
                    </Badge>
                    <h2 className={`fw-bold mb-3 ${idx === 0 ? 'display-6' : 'h4'}`}>{article.title}</h2>
                    <p className="text-muted mb-4">{article.excerpt}</p>
                    
                    <div className="mt-auto pt-4 border-top d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-center gap-2 small text-muted">
                        <User size={14} /> <span>{article.author}</span>
                        <span className="mx-1">•</span>
                        <Clock size={14} /> <span>{article.readTime}</span>
                      </div>
                      <Button variant="link" className="text-primary fw-bold text-decoration-none p-0 d-flex align-items-center">
                        Read More <ArrowRight size={18} className="ms-1" />
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Blog;
