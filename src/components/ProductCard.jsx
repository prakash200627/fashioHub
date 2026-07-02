import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Choose first size and color as default for quick-add
    const size = product.sizes[0] || 'One Size';
    const color = product.colors[0]?.name || 'One Size';
    
    addToCart(product, size, color, 1);
  };

  const badge = product.isNew 
    ? { text: 'New', className: 'badge-new' } 
    : (product.isBestSeller ? { text: 'Best Seller', className: 'badge-bestseller' } : null);

  return (
    <article className="product-card">
      <div className="product-image-container">
        {badge && (
          <div className="product-badges">
            <span className={`badge ${badge.className}`}>{badge.text}</span>
          </div>
        )}
        <Link to={`/product/${product.id}`} aria-label={`${product.name} Details`}>
          <img 
            src={product.images[0]} 
            alt={`${product.name} Front`} 
            className="product-img img-main" 
            loading="lazy" 
          />
          <img 
            src={product.images[1]} 
            alt={`${product.name} Back`} 
            className="product-img img-hover" 
            loading="lazy" 
          />
        </Link>
        <button 
          className="quick-add-btn" 
          onClick={handleQuickAdd}
        >
          Quick Add +
        </button>
      </div>
      
      <div className="product-card-meta">
        <div>
          <h3 className="product-card-title">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          <p className="product-card-category">{product.category}</p>
        </div>
        <span className="product-card-price">
          ₹{product.price.toLocaleString('en-IN')}
        </span>
      </div>
    </article>
  );
}
