import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Users, Target, Heart, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const stats = [
    { icon: <Users size={32} />, value: '1M+', label: 'Happy Customers' },
    { icon: <Target size={32} />, value: '50+', label: 'Global Brands' },
    { icon: <Heart size={32} />, value: '99%', label: 'Positive Reviews' },
    { icon: <Award size={32} />, value: '15+', label: 'Industry Awards' },
  ];

  return (
    <div className="py-5 fade-in">
      {/* Header */}
      <section className="bg-light py-5 mb-5 rounded-4 mx-3">
        <Container className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="display-4 fw-bold mb-3">About <span className="text-primary">ZenStore</span></h1>
            <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
              We are dedicated to providing the best shopping experience through curated collections, 
              exceptional service, and cutting-edge technology.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Mission */}
      <Container className="mb-5 py-5">
        <Row className="align-items-center gy-5">
          <Col lg={6}>
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
              alt="Team" 
              className="img-fluid rounded-4 shadow-lg"
            />
          </Col>
          <Col lg={6} className="ps-lg-5">
            <h2 className="fw-bold mb-4">Our Mission</h2>
            <p className="text-muted mb-4">
              At ZenStore, we believe that shopping should be more than just a transaction. It should be an 
              inspiring journey of discovery. Our mission is to bridge the gap between quality manufacturers 
              and discerning customers worldwide.
            </p>
            <p className="text-muted">
              Founded in 2024, we've grown from a small startup to a global leader in e-commerce, 
              always staying true to our core values of transparency, innovation, and sustainability.
            </p>
          </Col>
        </Row>
      </Container>

      {/* Stats */}
      <section className="py-5 bg-primary-gradient text-white rounded-5 mx-3 mb-5 shadow-lg">
        <Container>
          <Row className="text-center gy-4">
            {stats.map((stat, idx) => (
              <Col key={idx} md={3} xs={6}>
                <div className="mb-3 opacity-75">{stat.icon}</div>
                <h2 className="fw-bold mb-0">{stat.value}</h2>
                <p className="small text-uppercase opacity-75">{stat.label}</p>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Team Preview */}
      <Container className="py-5">
        <h2 className="fw-bold text-center mb-5">Our Core Values</h2>
        <Row className="g-4">
          {[
            { title: 'Quality First', text: 'We hand-pick every item to ensure it meets our rigorous standards.' },
            { title: 'Customer Obsession', text: 'Our support team is available 24/7 to assist you with any query.' },
            { title: 'Innovation', text: 'We constantly refine our platform to provide a seamless UX.' },
            { title: 'Sustainability', text: 'We partner with eco-friendly brands and use recyclable packaging.' },
          ].map((item, idx) => (
            <Col key={idx} md={6} lg={3}>
              <Card className="border-0 shadow-sm h-100 p-3 rounded-4 hover-lift">
                <Card.Body>
                  <h5 className="fw-bold text-primary mb-3">{item.title}</h5>
                  <p className="text-muted small mb-0">{item.text}</p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default About;
