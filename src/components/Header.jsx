import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { cartCount, setIsCartOpen, setIsSearchOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Scroll observer
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Init check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile nav on path change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Sticky Header */}
      <header className={`site-header ${scrolled || location.pathname !== '/' ? 'header-scrolled' : ''}`}>
        <div className="container header-container">
          {/* Mobile hamburger */}
          <button 
            className="header-ctrl-btn mobile-menu-btn" 
            onClick={() => setMobileOpen(true)}
            aria-label="Toggle navigation menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>

          <Link to="/" className="logo">
            FashionHub<span className="logo-accent">.</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="main-nav" aria-label="Desktop Navigation">
            <ul className="main-nav-list">
              <li>
                <NavLink 
                  to="/" 
                  className={({ isActive }) => `main-nav-link ${isActive ? 'text-gold' : ''}`}
                  end
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/shop" 
                  className={({ isActive }) => `main-nav-link ${isActive ? 'text-gold' : ''}`}
                >
                  Shop
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/about" 
                  className={({ isActive }) => `main-nav-link ${isActive ? 'text-gold' : ''}`}
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/contact" 
                  className={({ isActive }) => `main-nav-link ${isActive ? 'text-gold' : ''}`}
                >
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/account" 
                  className={({ isActive }) => `main-nav-link ${isActive ? 'text-gold' : ''}`}
                >
                  Account
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Controls */}
          <div className="header-controls">
            <button 
              className="header-ctrl-btn" 
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open search overlay"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </button>
            <button 
              className="header-ctrl-btn cart-icon-wrap" 
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping bag"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <div 
        className={`mobile-nav-overlay ${mobileOpen ? 'active' : ''}`}
        onClick={() => setMobileOpen(false)}
      ></div>
      <nav className={`mobile-nav ${mobileOpen ? 'active' : ''}`} aria-label="Mobile Navigation">
        <div className="mobile-nav-header">
          <span className="logo">FashionHub<span className="logo-accent">.</span></span>
          <button 
            className="close-mobile-nav" 
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <ul className="mobile-nav-list">
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'text-gold' : ''}`}
              end
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/shop" 
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'text-gold' : ''}`}
            >
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/about" 
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'text-gold' : ''}`}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'text-gold' : ''}`}
            >
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/account" 
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'text-gold' : ''}`}
            >
              Account
            </NavLink>
          </li>
        </ul>
        <div className="mobile-nav-footer">
          <p className="mobile-nav-meta">Hyderabadi Heritage & Artisanal Couture</p>
          <div className="mobile-socials">
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="Pinterest">Pinterest</a>
          </div>
        </div>
      </nav>
    </>
  );
}
