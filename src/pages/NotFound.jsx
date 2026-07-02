import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section-tight">
      <div className="container">
        
        <div className="error-page-container reveal-element revealed">
          <div className="error-code">404</div>
          <h1 className="error-title">Page Not Found</h1>
          <p className="error-desc">The silhouette, lookbook collection, or editorial layout you are trying to view does not exist in our design archive.</p>
          <div className="error-actions">
            <Link to="/" className="btn btn-primary">Return Home</Link>
            <Link to="/shop" className="btn btn-secondary">Explore Collection</Link>
          </div>
        </div>

      </div>
    </section>
  );
}
