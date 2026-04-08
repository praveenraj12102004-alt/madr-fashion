import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiMessageCircle, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          {/* Brand col */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="footer-logo-main">MADR</span>
              <span className="footer-logo-sub">FASHION BRAND</span>
            </div>
            <p className="footer-tagline">
              Premium men's T-shirts crafted<br />with pride in Tamil Nadu, India.
            </p>
            <div className="footer-socials">
              <a href="https://instagram.com/madrfashionbrand" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FiInstagram />
              </a>
              <a href="https://wa.me/918608154450" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="wa-social">
                <FiMessageCircle />
              </a>
              <a href="mailto:madrfashionbrand@gmail.com" aria-label="Email">
                <FiMail />
              </a>
            </div>
          </div>

          {/* Shop col */}
          <div className="footer-col">
            <h4>Shop</h4>
            <Link to="/products">All T-Shirts</Link>
            <Link to="/products?filter=new">New Arrivals</Link>
            <Link to="/products?filter=best">Best Sellers</Link>
            <Link to="/customize">Custom T-Shirts</Link>
          </div>

          {/* Company col */}
          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/admin">Admin Panel</Link>
          </div>

          {/* Contact col */}
          <div className="footer-col">
            <h4>Get In Touch</h4>
            <a href="https://wa.me/918608154450" target="_blank" rel="noopener noreferrer" className="footer-contact-item">
              <FiPhone size={13} /> +91 86081 54450
            </a>
            <a href="mailto:madrfashionbrand@gmail.com" className="footer-contact-item">
              <FiMail size={13} /> madrfashionbrand@gmail.com
            </a>
            <span className="footer-contact-item">
              <FiMapPin size={13} /> Tamil Nadu, India
            </span>
            <span className="footer-hours">Mon–Sat: 9 AM – 7 PM IST</span>
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <div className="footer-newsletter-text">
            <p>Join the MADR community</p>
            <span>Get early access to new drops &amp; exclusive offers</span>
          </div>
          <form
            className="footer-newsletter-form"
            onSubmit={(e) => {
              e.preventDefault();
              const input = e.target.querySelector('input');
              if (input.value) {
                alert(`✓ Subscribed! Thank you, we'll be in touch.`);
                input.value = '';
              }
            }}
          >
            <input type="email" placeholder="Your email address" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p>© {year} MADR Fashion Brand. All rights reserved. Made with ❤️ in Tamil Nadu, India.</p>
          <p>
            Orders via WhatsApp:{' '}
            <a href="https://wa.me/918608154450" target="_blank" rel="noopener noreferrer">
              +91 86081 54450
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
