import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { Send, Mail, Phone, MapPin, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="py-5 fade-in">
      <Container>
        <Row className="gy-5">
          <Col lg={5}>
            <div className="mb-5">
              <h1 className="display-4 fw-bold mb-4">Get in <span className="text-primary">Touch</span></h1>
              <p className="text-muted lead">
                Have a question or feedback? We'd love to hear from you. Our team typically responds within 24 hours.
              </p>
            </div>

            <div className="d-flex flex-column gap-4">
              <div className="d-flex gap-3 align-items-center p-3 bg-white rounded-4 shadow-sm">
                <div className="bg-primary-subtle p-3 rounded-3 text-primary"><Mail size={24} /></div>
                <div>
                  <h6 className="fw-bold mb-0">Email Us</h6>
                  <p className="text-muted small mb-0">support@zenstore.com</p>
                </div>
              </div>
              <div className="d-flex gap-3 align-items-center p-3 bg-white rounded-4 shadow-sm">
                <div className="bg-primary-subtle p-3 rounded-3 text-primary"><Phone size={24} /></div>
                <div>
                  <h6 className="fw-bold mb-0">Call Us</h6>
                  <p className="text-muted small mb-0">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="d-flex gap-3 align-items-center p-3 bg-white rounded-4 shadow-sm">
                <div className="bg-primary-subtle p-3 rounded-3 text-primary"><MapPin size={24} /></div>
                <div>
                  <h6 className="fw-bold mb-0">Our Office</h6>
                  <p className="text-muted small mb-0">123 Commerce St, New York, NY</p>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={7}>
            <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
              <Card.Body className="p-5">
                {submitted ? (
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-5"
                  >
                    <CheckCircle size={80} className="text-success mb-4" />
                    <h2 className="fw-bold mb-3">Message Sent!</h2>
                    <p className="text-muted mb-4">Thank you for reaching out. We'll get back to you shortly.</p>
                    <Button variant="outline-primary" onClick={() => setSubmitted(false)}>Send another message</Button>
                  </motion.div>
                ) : (
                  <Form onSubmit={handleSubmit}>
                    <Row className="g-4">
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="small fw-bold">Full Name</Form.Label>
                          <Form.Control 
                            required 
                            name="name"
                            placeholder="John Doe" 
                            className="py-2"
                            value={formData.name}
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="small fw-bold">Email Address</Form.Label>
                          <Form.Control 
                            required 
                            type="email" 
                            name="email"
                            placeholder="john@example.com" 
                            className="py-2"
                            value={formData.email}
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Col>
                      <Col xs={12}>
                        <Form.Group>
                          <Form.Label className="small fw-bold">Subject</Form.Label>
                          <Form.Control 
                            required 
                            name="subject"
                            placeholder="How can we help?" 
                            className="py-2"
                            value={formData.subject}
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Col>
                      <Col xs={12}>
                        <Form.Group>
                          <Form.Label className="small fw-bold">Message</Form.Label>
                          <Form.Control 
                            required 
                            as="textarea" 
                            name="message"
                            rows={5} 
                            placeholder="Write your message here..." 
                            value={formData.message}
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Col>
                      <Col xs={12}>
                        <Button 
                          type="submit" 
                          className="btn-primary-custom w-100 py-3 fw-bold d-flex align-items-center justify-content-center"
                          disabled={loading}
                        >
                          {loading ? 'Sending...' : (
                            <>
                              Send Message <Send size={18} className="ms-2" />
                            </>
                          )}
                        </Button>
                      </Col>
                    </Row>
                  </Form>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Contact;
