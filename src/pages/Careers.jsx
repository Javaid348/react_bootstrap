import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Badge } from 'react-bootstrap';
import { Briefcase, MapPin, Clock, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const jobs = [
  { id: 1, title: 'Senior Frontend Developer', dept: 'Engineering', location: 'Remote', type: 'Full-time' },
  { id: 2, title: 'Product Designer', dept: 'Design', location: 'New York', type: 'Full-time' },
  { id: 3, title: 'Customer Support Lead', dept: 'Operations', location: 'Remote', type: 'Contract' },
  { id: 4, title: 'Marketing Manager', dept: 'Marketing', location: 'London', type: 'Full-time' },
  { id: 5, title: 'Backend Engineer (Node.js)', dept: 'Engineering', location: 'Berlin', type: 'Full-time' },
  { id: 6, title: 'HR Coordinator', dept: 'People', location: 'New York', type: 'Part-time' },
];

const Careers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');

  const filteredJobs = jobs.filter(job => 
    (selectedDept === 'All' || job.dept === selectedDept) &&
    (job.title.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const departments = ['All', ...new Set(jobs.map(j => j.dept))];

  return (
    <div className="py-5 fade-in">
      <section className="bg-primary-gradient text-white py-5 mb-5 rounded-4 mx-3 text-center shadow-lg">
        <Container>
          <h1 className="display-4 fw-bold mb-3">Join the ZenStore Team</h1>
          <p className="lead opacity-75 mx-auto" style={{ maxWidth: '600px' }}>
            Help us redefine the future of e-commerce. We're looking for passionate individuals 
            who want to make an impact.
          </p>
        </Container>
      </section>

      <Container>
        <Row className="mb-5 g-3 align-items-center">
          <Col md={6}>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0"><Search size={18} /></span>
              <Form.Control 
                className="border-start-0" 
                placeholder="Search job titles..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </Col>
          <Col md={6}>
            <div className="d-flex gap-2 flex-wrap justify-content-md-end">
              {departments.map(dept => (
                <Button 
                  key={dept}
                  variant={selectedDept === dept ? 'primary' : 'outline-secondary'}
                  size="sm"
                  className="rounded-pill px-3"
                  onClick={() => setSelectedDept(dept)}
                >
                  {dept}
                </Button>
              ))}
            </div>
          </Col>
        </Row>

        <Row className="gy-4">
          <AnimatePresence>
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <Col key={job.id} xs={12}>
                  <motion.div
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    <Card className="border-0 shadow-sm rounded-4 hover-lift overflow-hidden">
                      <Card.Body className="p-4 d-md-flex align-items-center justify-content-between">
                        <div>
                          <Badge bg="primary-subtle" className="text-primary mb-2">{job.dept}</Badge>
                          <h4 className="fw-bold mb-3">{job.title}</h4>
                          <div className="d-flex gap-3 text-muted small">
                            <span className="d-flex align-items-center"><MapPin size={14} className="me-1" /> {job.location}</span>
                            <span className="d-flex align-items-center"><Clock size={14} className="me-1" /> {job.type}</span>
                          </div>
                        </div>
                        <div className="mt-4 mt-md-0">
                          <Button className="btn-primary-custom px-4 py-2">Apply Now</Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </motion.div>
                </Col>
              ))
            ) : (
              <Col xs={12} className="text-center py-5">
                <div className="bg-light p-5 rounded-4">
                  <Briefcase size={48} className="text-muted mb-3 opacity-50" />
                  <h4>No vacancies found</h4>
                  <p className="text-muted">Try adjusting your search or category filters.</p>
                </div>
              </Col>
            )}
          </AnimatePresence>
        </Row>
      </Container>
    </div>
  );
};

export default Careers;
