import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, showToast } = useCart();
  
  // Find product
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  // Selection & Gallery states
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [qty, setQty] = useState(1);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Reset selections when product ID changes
  useEffect(() => {
    if (product) {
      setActiveImgIndex(0);
      setSelectedColor(product.colors[0]?.name || '');
      setSelectedSize(product.sizes[0] || '');
      setQty(1);
    }
  }, [id, product]);

  if (!product) {
    return (
      <section className="section-tight">
        <div className="container text-center">
          <h2>Product Not Found</h2>
          <p>The design you are looking for is not in our archives.</p>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: '2rem' }}>
            Go to Shop
          </Link>
        </div>
      </section>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      showToast('Please select a size.', 'error');
      return;
    }
    if (!selectedColor) {
      showToast('Please select a color.', 'error');
      return;
    }

    addToCart(product, selectedSize, selectedColor, qty);
    setQty(1); // Reset quantity selector
  };

  // Get related products (same category, excluding current product, max 3)
  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, 3);

  // Fallback to other categories if less than 3
  if (relatedProducts.length < 3) {
    const extra = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category !== product.category
    ).slice(0, 3 - relatedProducts.length);
    relatedProducts.push(...extra);
  }

  return (
    <>
      <section className="section-tight">
        <div className="container">
          <div className="product-details-grid">
            
            {/* Image Gallery */}
            <div className="product-gallery-container">
              <div className="product-gallery-thumbnails">
                {product.images.map((img, idx) => (
                  <img 
                    key={idx}
                    src={img} 
                    alt={`${product.name} Thumbnail ${idx + 1}`} 
                    className={`gallery-thumb ${activeImgIndex === idx ? 'active' : ''}`}
                    onClick={() => setActiveImgIndex(idx)}
                  />
                ))}
              </div>
              <div 
                className="product-gallery-main"
                onClick={() => setIsLightboxOpen(true)}
              >
                <img 
                  src={product.images[activeImgIndex]} 
                  alt={product.name} 
                  className="product-gallery-main-img"
                  title="Click to zoom"
                />
              </div>
            </div>

            {/* Info Side */}
            <div className="product-info-side">
              <span className="product-category-meta">{product.category}</span>
              <h1 className="product-detail-name">{product.name}</h1>
              <p className="product-detail-price">₹{product.price.toLocaleString('en-IN')}</p>
              
              <p className="product-detail-description">{product.description}</p>

              {/* Color Select */}
              <div className="product-selection-block">
                <h3 className="selection-title">
                  Select Color: 
                  <span style={{ 
                    fontWeight: 500, 
                    fontFamily: 'var(--font-sans)', 
                    textTransform: 'none', 
                    letterSpacing: 0, 
                    color: 'var(--text-secondary)',
                    marginLeft: '0.5rem'
                  }}>
                    {selectedColor}
                  </span>
                </h3>
                <div className="color-dot-grid">
                  {product.colors.map((c) => (
                    <label key={c.name} className="color-dot-label" title={c.name}>
                      <input 
                        type="radio" 
                        name="detailColor" 
                        className="color-dot-input" 
                        value={c.name}
                        checked={selectedColor === c.name}
                        onChange={() => setSelectedColor(c.name)}
                      />
                      <span className="color-dot-visual" style={{ backgroundColor: c.hex }}></span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Size Select */}
              {product.sizes.length === 1 && product.sizes[0] === 'One Size' ? null : (
                <div className="product-selection-block">
                  <h3 className="selection-title">Select Size:</h3>
                  <div className="size-pill-grid">
                    {product.sizes.map((s) => (
                      <label key={s} className="size-pill-label">
                        <input 
                          type="radio" 
                          name="detailSize" 
                          className="size-pill-input" 
                          value={s}
                          checked={selectedSize === s}
                          onChange={() => setSelectedSize(s)}
                        />
                        <span className="size-pill-visual">{s}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Purchase Controls */}
              <div className="product-purchase-controls">
                <div className="quantity-selector">
                  <button 
                    className="qty-btn"
                    onClick={() => qty > 1 && setQty(qty - 1)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="qty-val">{qty}</span>
                  <button 
                    className="qty-btn"
                    onClick={() => setQty(qty + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <button 
                  className="btn btn-primary"
                  onClick={handleAddToCart}
                >
                  Add to Bag
                </button>
              </div>

              {/* Details specifications */}
              <ul className="product-specs-list">
                {product.details.map((spec, index) => (
                  <li key={index}>{spec}</li>
                ))}
              </ul>

            </div>

          </div>
        </div>
      </section>

      {/* Lightbox zoom overlay */}
      {isLightboxOpen && (
        <div 
          className="lightbox-modal active" 
          onClick={() => setIsLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button 
            className="close-lightbox-btn" 
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Close zoom window"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img 
              src={product.images[activeImgIndex]} 
              alt={product.name} 
              className="lightbox-img" 
            />
          </div>
        </div>
      )}

      {/* Related Products Grid */}
      <section className="section" style={{ borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="section-title-wrap">
            <span className="section-subtitle">RECOMMENDED CREATIONS</span>
            <h2 className="section-title">Complete The Look</h2>
          </div>
          <div className="shop-products-grid">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
