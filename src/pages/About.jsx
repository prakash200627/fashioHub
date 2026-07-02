import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function About() {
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

  return (
    <>
      {/* Brand Legacy Story Grid */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            
            {/* Image side */}
            <div className="about-img-wrap reveal-element">
              <img 
                src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80" 
                alt="Weaving threads and design studio portrait" 
                style={{ boxShadow: 'var(--shadow-md)', width: '100%', aspectRatio: '4/5', objectFit: 'cover' }} 
                loading="lazy" 
              />
              <div className="about-img-overlay-card">
                <h4>FashionHub</h4>
                <p>Translates to "Golden Thread" in southern heritage. Hand-loomed in traditional clusters, tailored in Hyderabad studio.</p>
              </div>
            </div>

            {/* Text side */}
            <div className="about-content reveal-element delay-1">
              <span className="section-subtitle">THE DIARY OF SHADES</span>
              <h2>Spinning Heritage into Contemporary Silhouettes</h2>
              <p>Our story starts at the loom. Named after the historic gold-dipped threads (Kora Zari) used in royal garments, <strong>FashionHub</strong> was born from a desire to bridge the gap between traditional weaver clusters and global design sensibilities.</p>
              <p>Based in the historic city of Hyderabad, India, our studio works directly with master weavers across Pochampally, Kanjeevaram, and Chanderi. By eliminating middlemen, we ensure that our master craftsmen receive fair wages while preserving age-old, generational double-ikat and double-warp hand-looming techniques.</p>
              <p>Every piece we design is built from 100% natural, biodegradable fibers, hand-dyed with organic dyes, and hand-embroidered by local zardozi and dabka artisans. Designed to drape fluidly, worn with pride.</p>
              <Link to="/shop" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
                Explore Catalog
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Brand Values Cards */}
      <section className="section" id="values" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="section-title-wrap center-align reveal-element">
            <span className="section-subtitle">Brand Pillars</span>
            <h2>Our Core Values</h2>
            <p className="section-desc">We measure our luxury by the integrity of our source materials and direct relationship with weaving families.</p>
          </div>

          <div className="values-grid">
            {/* Value 1 */}
            <div className="value-card reveal-element">
              <div className="value-icon" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-.778.099-1.533.284-2.253" />
                </svg>
              </div>
              <h3 className="value-title">Loom Purity</h3>
              <p className="value-desc">We work with pure silks, organic linens, and double-ikat cottons. No blended synthetic fibers are allowed in our studio.</p>
            </div>
            {/* Value 2 */}
            <div className="value-card reveal-element delay-1">
              <div className="value-icon" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94-3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
              </div>
              <h3 className="value-title">Fair-Wage Guild</h3>
              <p className="value-desc">Direct-to-weaver partnerships ensure transparency. 40% of each garment's purchase cost goes directly to our weaving family accounts.</p>
            </div>
            {/* Value 3 */}
            <div className="value-card reveal-element delay-2">
              <div className="value-icon" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 21l8.982-2.349a11.969 11.969 0 003.486-1.748L21 15v-1.5L9.813 15.904zM3 13.5h9M3 10.5h18M3 7.5h12m-6 3a3 3 0 11-6 0 3 3 0 016 0zm10.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
              </div>
              <h3 className="value-title">Bespoke Fitting</h3>
              <p className="value-desc">We offer complimentary bespoke customization. Every online order can be fitted in our Hyderabad studio or via virtual tailors.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
