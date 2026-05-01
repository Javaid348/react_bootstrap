import React from 'react';
import { Container, Row, Col, Button, Table, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <Container className="py-5 text-center fade-in">
        <div className="py-5">
          <ShoppingBag size={80} className="text-muted mb-4 opacity-25" />
          <h2 className="fw-bold mb-3">Your cart is empty</h2>
          <p className="text-muted mb-5">Looks like you haven't added anything to your cart yet.</p>
          <Button as={Link} to="/products" className="btn-primary-custom px-5 py-3">
            Start Shopping
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5 fade-in">
      <h2 className="fw-bold mb-5">Shopping Cart</h2>
      <Row className="gy-4">
        <Col lg={8}>
          <div className="bg-white rounded-4 shadow-sm overflow-hidden mb-4">
            <div className="table-responsive">
              <Table borderless className="align-middle mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="px-4 py-3">Product</th>
                    <th className="py-3">Price</th>
                    <th className="py-3">Quantity</th>
                    <th className="py-3">Subtotal</th>
                    <th className="py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence mode="popLayout">
                    {cart.map((item) => (
                      <motion.tr 
                        key={item.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, x: -50 }}
                        className="border-bottom"
                      >
                        <td className="px-4 py-4">
                          <div className="d-flex align-items-center">
                            <div className="bg-light p-2 rounded-3 me-3" style={{ width: '70px' }}>
                              <img src={item.image} alt={item.title} className="img-fluid" style={{ maxHeight: '50px', objectFit: 'contain' }} />
                            </div>
                            <div style={{ maxWidth: '200px' }}>
                              <h6 className="fw-bold mb-0 text-truncate">{item.title}</h6>
                              <span className="text-muted small text-uppercase">{item.category}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 fw-bold">${item.price.toFixed(2)}</td>
                        <td className="py-4">
                          <div className="d-flex align-items-center gap-2">
                            <Button 
                              variant="light" 
                              size="sm" 
                              className="rounded-circle p-1"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus size={14} />
                            </Button>
                            <span className="fw-bold px-2">{item.quantity}</span>
                            <Button 
                              variant="light" 
                              size="sm" 
                              className="rounded-circle p-1"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus size={14} />
                            </Button>
                          </div>
                        </td>
                        <td className="py-4 fw-bold text-primary">${(item.price * item.quantity).toFixed(2)}</td>
                        <td className="py-4 text-end px-4">
                          <Button 
                            variant="link" 
                            className="text-danger p-0"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Trash2 size={18} />
                          </Button>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </Table>
            </div>
          </div>
          <div className="d-flex justify-content-between">
            <Button variant="link" className="text-decoration-none text-muted" onClick={clearCart}>
              Clear Cart
            </Button>
            <Button as={Link} to="/products" variant="link" className="text-decoration-none fw-bold">
              Continue Shopping
            </Button>
          </div>
        </Col>
        <Col lg={4}>
          <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
            <Card.Body className="p-4">
              <h5 className="fw-bold mb-4">Order Summary</h5>
              <div className="d-flex justify-content-between mb-3 text-muted">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3 text-muted">
                <span>Shipping</span>
                <span className="text-success">Free</span>
              </div>
              <div className="d-flex justify-content-between mb-4 text-muted">
                <span>Tax</span>
                <span>$0.00</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-5">
                <span className="fs-5 fw-bold">Total</span>
                <span className="fs-5 fw-bold text-primary">${cartTotal.toFixed(2)}</span>
              </div>
              <Button className="btn-primary-custom w-100 py-3 fw-bold fs-5 shadow-sm d-flex align-items-center justify-content-center">
                Checkout <ArrowRight size={20} className="ms-2" />
              </Button>
            </Card.Body>
          </Card>
          <div className="mt-4 p-3 bg-primary-subtle text-primary rounded-3 small text-center">
            Promo code <strong>ZEN20</strong> applied for 20% discount (optional)
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;
