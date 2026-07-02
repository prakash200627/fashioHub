import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export default function Home() {
  const { showToast } = useCart();
  const featuredProducts = PRODUCTS.slice(0, 6);

  // Scroll reveal setup
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal-element');
    
    if ('IntersectionObserver' in window && revealElements.length > 0) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      revealElements.forEach(el => observer.observe(el));
      return () => observer.disconnect();
    } else {
      revealElements.forEach(el => el.classList.add('revealed'));
    }
  }, []);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const input = e.target.querySelector('input[type="email"]');
    if (input && input.value.trim()) {
      showToast('Thank you! You have subscribed to the FashionHub Journal.', 'success');
      input.value = '';
    }
  };

  return (
    <>
      {/* Asymmetric Split-Screen Hero */}
      <section className="hero-section">
        <div className="hero-content-side reveal-element">
          <span className="hero-tagline">FashionHub Heritage Couture</span>
          <h1 className="hero-title">Where Royal Heritage Meets Contemporary Elegance.</h1>
          <p class="hero-desc">
            Experience luxury apparel inspired by the historic Nizam courts of Hyderabad, woven by master weavers and finished with hand-crafted embroidery.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary">Explore Shop</Link>
            <Link to="/about" className="btn btn-secondary">Our Story</Link>
          </div>
        </div>
        <div className="hero-image-side reveal-element delay-1">
          <img 
            src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=80" 
            alt="Premium ivory traditional Indian outfit" 
            className="hero-img" 
            loading="eager" 
          />
          <span className="hero-image-credit">Unsplash Editorial</span>
        </div>
      </section>

      {/* Horizontal Auto-Scrolling Marquee */}
      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-content">
          <span>POCHAMPALLY DOUBLE IKAT</span><div className="marquee-dot"></div>
          <span>PURE KANJEEVARAM SILK</span><div className="marquee-dot"></div>
          <span>NIZAM METALLIC ZARDOZI</span><div className="marquee-dot"></div>
          <span>HAND-LOOMED IN INDIA</span><div className="marquee-dot"></div>
          <span>AUTHENTIC ARTISANAL FUSION</span><div className="marquee-dot"></div>
          <span>POCHAMPALLY DOUBLE IKAT</span><div className="marquee-dot"></div>
          <span>PURE KANJEEVARAM SILK</span><div className="marquee-dot"></div>
          <span>NIZAM METALLIC ZARDOZI</span><div className="marquee-dot"></div>
          <span>HAND-LOOMED IN INDIA</span><div className="marquee-dot"></div>
        </div>
      </div>

      {/* Featured Categories */}
      <section className="section">
        <div className="container">
          <div className="section-title-wrap center-align reveal-element">
            <span className="section-subtitle">Curated Silhouettes</span>
            <h2 className="section-title">Shop by Collection</h2>
            <p className="section-desc">Each garment tells a story of geometric precision, metallic threadwork, and rich looms.</p>
          </div>
          
          <div className="category-grid">
            {/* Category 1 */}
            <div className="category-card reveal-element">
              <img 
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80" 
                alt="Silk Sarees Collection" 
                className="category-card-img" 
                loading="lazy" 
              />
              <div className="category-card-info">
                <h3 className="category-title">Sarees</h3>
                <Link to="/shop?category=Sarees" className="category-link">
                  View Collection
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </div>
            {/* Category 2 */}
            <div className="category-card reveal-element delay-1">
              <img 
                src="https://images.unsplash.com/photo-1608748010899-18f300247112?auto=format&fit=crop&w=800&q=80" 
                alt="Kurtas and Tunics Collection" 
                className="category-card-img" 
                loading="lazy" 
              />
              <div className="category-card-info">
                <h3 className="category-title">Kurtas</h3>
                <Link to="/shop?category=Kurtas%20%26%20Tunics" className="category-link">
                  View Collection
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </div>
            {/* Category 3 */}
            <div className="category-card reveal-element delay-2">
              <img 
                src="https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80" 
                alt="Contemporary Fusion Wear Collection" 
                className="category-card-img" 
                loading="lazy" 
              />
              <div className="category-card-info">
                <h3 className="category-title">Fusion Wear</h3>
                <Link to="/shop?category=Fusion%20Wear" className="category-link">
                  View Collection
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Staggered featured grid */}
      <section className="section" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="container">
          <div className="section-title-wrap reveal-element">
            <span className="section-subtitle">Summer / Autumn Edition</span>
            <h2 className="section-title">Featured Creations</h2>
            <p className="section-desc">Signature designs that blend artisanal heritage with lightweight, contemporary cuts.</p>
          </div>

          <div className="staggered-grid-wrap">
            {featuredProducts.map((p, idx) => (
              <div 
                key={p.id}
                className={`reveal-element ${idx % 3 === 1 ? 'delay-1' : idx % 3 === 2 ? 'delay-2' : ''}`}
              >
                <ProductCard product={p} />
              </div>
            ))}
          </div>

          <div className="text-center" style={{ marginTop: '7rem' }}>
            <Link to="/shop" className="btn btn-secondary reveal-element">Browse Full Shop</Link>
          </div>
        </div>
      </section>

      {/* Editorial / Lookbook Magazine Section */}
      <section className="section lookbook-section">
        <div className="container">
          <div className="lookbook-grid">
            <div className="lookbook-editorial-side reveal-element">
              <span className="section-subtitle">THE DIARY OF WEAVES</span>
              <h2 className="section-title">The Heritage Collection</h2>
              <blockquote className="editorial-quote">
                "Weaving is not just interlocking threads, it is spinning stories of kingdoms, handcrafts, and families."
              </blockquote>
              <p className="editorial-body">
                Inspired by the architectural arches of the Deccan plateau and the delicate hand-paintings of local craft clusters, our lookbook highlights the elegance of pure raw silks layered with gossamer cottons. Styled to be worn under the Deccan sun.
              </p>
              <Link to="/about" className="btn btn-underline">Explore Lookbook</Link>
            </div>
            <div className="lookbook-image-side reveal-element delay-1">
              <img 
                src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80" 
                alt="Large editorial lookbook portrait" 
                className="lb-img-large" 
                loading="lazy" 
              />
              <img 
                src="https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&w=500&q=80" 
                alt="Layered detailing crop editorial portrait" 
                className="lb-img-small" 
                loading="lazy" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-title-wrap center-align reveal-element">
            <span className="section-subtitle">CONNOISSEURS SPEAKS</span>
            <h2 className="section-title">What Our Patrons Say</h2>
            <p className="section-desc">Client reviews reflecting the premium craftsmanship and bespoke fitting services.</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card reveal-element">
              <div className="star-rating" aria-label="Rated 5 stars out of 5">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="testimonial-text">
                "The Nizam Anarkali set fit perfectly out of the box. The weight of the silk and the details on the hand embroidery are exquisite. A real piece of art."
              </p>
              <cite className="testimonial-author">Ananya Reddy</cite>
              <span className="testimonial-location">Hyderabad, IN</span>
            </div>
            <div className="testimonial-card reveal-element delay-1">
              <div className="star-rating" aria-label="Rated 5 stars out of 5">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="testimonial-text">
                "I ordered the Pochampally Ikat Dress for a gallery opening. The asymmetric fit received so many compliments. It blends contemporary cuts with our roots seamlessly."
              </p>
              <cite className="testimonial-author">Meera Deshmukh</cite>
              <span className="testimonial-location">Mumbai, IN</span>
            </div>
            <div className="testimonial-card reveal-element delay-2">
              <div className="star-rating" aria-label="Rated 5 stars out of 5">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="testimonial-text">
                "The bridal lehenga was designed in collaboration with their Hyd studio. The double organza dupatta layering feels incredibly regal. Highly recommended."
              </p>
              <cite className="testimonial-author">Priyanka Rao</cite>
              <span className="testimonial-location">London, UK</span>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section newsletter-section">
        <div className="container">
          <div className="newsletter-content reveal-element">
            <span class="section-subtitle">THE COUTURE CLUB</span>
            <h2 className="section-title">Receive The FashionHub Journal</h2>
            <p class="section-desc">Be notified of collection previews, digital lookbooks, and textile studio journals from our loom workshops.</p>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="newsletter-input" 
                aria-label="Email address for newsletter" 
                required 
              />
              <button type="submit" className="newsletter-submit">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
