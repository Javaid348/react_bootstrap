import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AppNavbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import About from './pages/About';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import Featured from './pages/Featured';
import NewArrivals from './pages/NewArrivals';
import Discounts from './pages/Discounts';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <AppNavbar />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/featured" element={<Featured />} />
          <Route path="/new-arrivals" element={<NewArrivals />} />
          <Route path="/discounts" element={<Discounts />} />
          <Route path="*" element={
            <div className="text-center py-5">
              <h1>404</h1>
              <p>Page Not Found</p>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
