import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          
          <div className="footer-brand">
            <h3>FashionHub<span className="logo-accent">.</span></h3>
            <p>Premium handcrafted clothing celebrating India's rich handlooms, designed in Hyderabad, India.</p>
            <div className="footer-socials">
              <ul className="footer-social-list">
                <li><a href="#" className="footer-social-link" aria-label="Instagram">Instagram</a></li>
                <li><a href="#" class="footer-social-link" aria-label="Pinterest">Pinterest</a></li>
                <li><a href="#" class="footer-social-link" aria-label="Facebook">Facebook</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-col">
            <h4>Collection</h4>
            <ul className="footer-links-list">
              <li><Link to="/shop?category=Sarees" className="footer-link">Sarees</Link></li>
              <li><Link to="/shop?category=Kurtas%20%26%20Tunics" className="footer-link">Kurtas</Link></li>
              <li><Link to="/shop?category=Lehengas" className="footer-link">Lehengas</Link></li>
              <li><Link to="/shop?category=Fusion%20Wear" className="footer-link">Fusion Wear</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Bespoke Studio</h4>
            <ul className="footer-links-list">
              <li><Link to="/about" className="footer-link">Our Legacy</Link></li>
              <li><Link to="/about#values" className="footer-link">Artisans</Link></li>
              <li><Link to="/contact" className="footer-link">Bespoke Fitting</Link></li>
              <li><Link to="/contact" className="footer-link">Loom Consultations</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Customer Service</h4>
            <ul className="footer-links-list">
              <li><Link to="/contact" className="footer-link">Contact Concierge</Link></li>
              <li><a href="#" className="footer-link">Shipping & Returns</a></li>
              <li><a href="#" className="footer-link">Sizing Guide</a></li>
              <li><a href="#" className="footer-link">Care Instructions</a></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 FashionHub Private Limited. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms & Conditions</a>
            <a href="/sitemap.xml" className="footer-link">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
