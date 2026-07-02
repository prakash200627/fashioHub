import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Filter States
  const [category, setCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState(80000);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [sortOption, setSortOption] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');

  // Sync state from query parameters on load
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setCategory(cat);
    } else {
      setCategory('all');
    }

    const search = searchParams.get('search');
    if (search) {
      setSearchQuery(search.toLowerCase());
    } else {
      setSearchQuery('');
    }
  }, [searchParams]);

  // Handle Category changes
  const handleCategoryClick = (catName, e) => {
    e.preventDefault();
    setCategory(catName);
    
    // Update Search Params
    const newParams = new URLSearchParams(searchParams);
    if (catName === 'all') {
      newParams.delete('category');
    } else {
      newParams.set('category', catName);
    }
    newParams.delete('search'); // Clear search when switching categories
    setSearchParams(newParams);
    setSearchQuery('');
  };

  // Handle Size checkbox changes
  const handleSizeChange = (size) => {
    setSelectedSizes((prev) => 
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  // Handle Color checkbox changes
  const handleColorChange = (color) => {
    setSelectedColors((prev) => 
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  // Clear all active filters
  const handleClearFilters = () => {
    setCategory('all');
    setMaxPrice(80000);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSearchQuery('');
    setSortOption('popular');
    setSearchParams({});
  };

  // Filter and Sort Processing
  const filteredProducts = PRODUCTS.filter((p) => {
    // 1. Category
    if (category !== 'all' && p.category !== category) return false;
    
    // 2. Max Price
    if (p.price > maxPrice) return false;

    // 3. Size selection
    if (selectedSizes.length > 0) {
      const hasSize = p.sizes.some((sz) => selectedSizes.includes(sz));
      if (!hasSize) return false;
    }

    // 4. Color selection
    if (selectedColors.length > 0) {
      const hasColor = p.colors.some((col) => selectedColors.includes(col.name));
      if (!hasColor) return false;
    }

    // 5. Search lookup
    if (searchQuery) {
      const nameMatch = p.name.toLowerCase().includes(searchQuery);
      const descMatch = p.description.toLowerCase().includes(searchQuery);
      const catMatch = p.category.toLowerCase().includes(searchQuery);
      if (!nameMatch && !descMatch && !catMatch) return false;
    }

    return true;
  }).sort((a, b) => {
    if (sortOption === 'popular') {
      return b.rating - a.rating;
    }
    if (sortOption === 'price-low') {
      return a.price - b.price;
    }
    if (sortOption === 'price-high') {
      return b.price - a.price;
    }
    return 0;
  });

  return (
    <section className="section-tight">
      <div className="container">
        
        {/* Title Block */}
        <div className="section-title-wrap">
          <span className="section-subtitle">Premium Loom Catalog</span>
          <h1 className="section-title">
            {searchQuery ? `Search Results` : 'The Collection'}
          </h1>
          <p className="section-desc">
            Handcrafted items built using heritage Indian techniques, designed for modern silhouettes.
          </p>
        </div>

        <div className="shop-layout">
          {/* Filters Sidebar */}
          <aside className="filter-sidebar">
            
            {/* Categories */}
            <div className="filter-block">
              <h3 className="filter-title">Collections</h3>
              <ul className="filter-list">
                <li>
                  <a 
                    href="#" 
                    className={`filter-category-link ${category === 'all' ? 'active' : ''}`}
                    onClick={(e) => handleCategoryClick('all', e)}
                  >
                    All Collections
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className={`filter-category-link ${category === 'Sarees' ? 'active' : ''}`}
                    onClick={(e) => handleCategoryClick('Sarees', e)}
                  >
                    Sarees
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className={`filter-category-link ${category === 'Kurtas & Tunics' ? 'active' : ''}`}
                    onClick={(e) => handleCategoryClick('Kurtas & Tunics', e)}
                  >
                    Kurtas & Tunics
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className={`filter-category-link ${category === 'Lehengas' ? 'active' : ''}`}
                    onClick={(e) => handleCategoryClick('Lehengas', e)}
                  >
                    Lehengas
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className={`filter-category-link ${category === 'Fusion Wear' ? 'active' : ''}`}
                    onClick={(e) => handleCategoryClick('Fusion Wear', e)}
                  >
                    Fusion Wear
                  </a>
                </li>
              </ul>
            </div>

            {/* Price Limit */}
            <div className="filter-block">
              <h3 class="filter-title">Maximum Price</h3>
              <div className="price-range-wrap">
                <input 
                  type="range" 
                  className="price-slider" 
                  min="10000" 
                  max="80000" 
                  step="5000" 
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                />
                <div className="price-values">
                  <span>₹10,000</span>
                  <span>₹{maxPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Sizes */}
            <div className="filter-block">
              <h3 className="filter-title">Filter by Size</h3>
              <div className="size-pill-grid">
                {['XS', 'S', 'M', 'L', 'XL', 'One Size'].map((sz) => (
                  <label key={sz} className="size-pill-label">
                    <input 
                      type="checkbox" 
                      className="size-pill-input" 
                      checked={selectedSizes.includes(sz)}
                      onChange={() => handleSizeChange(sz)}
                    />
                    <span className="size-pill-visual">{sz === 'One Size' ? 'OS' : sz}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div className="filter-block">
              <h3 className="filter-title">Filter by Color</h3>
              <div className="color-dot-grid">
                {[
                  { name: 'Ivory', hex: '#FDFBF7' },
                  { name: 'Gold', hex: '#C9A66B' },
                  { name: 'Crimson', hex: '#9E2A2B' },
                  { name: 'Espresso', hex: '#1E1A17' },
                  { name: 'Emerald', hex: '#1A433A' },
                  { name: 'Rose Pink', hex: '#E3A3A3' }
                ].map((col) => (
                  <label key={col.name} className="color-dot-label" title={col.name}>
                    <input 
                      type="checkbox" 
                      className="color-dot-input" 
                      checked={selectedColors.includes(col.name)}
                      onChange={() => handleColorChange(col.name)}
                    />
                    <span className="color-dot-visual" style={{ backgroundColor: col.hex }}></span>
                  </label>
                ))}
              </div>
            </div>

            <button 
              onClick={handleClearFilters}
              className="btn btn-secondary btn-sm btn-full" 
              style={{ marginTop: '1rem' }}
            >
              Clear Filters
            </button>

          </aside>

          {/* Catalog Listing */}
          <div className="products-content">
            
            {/* Header controls bar */}
            <div className="shop-header-controls">
              <span className="results-count">
                {filteredProducts.length === 0 
                  ? 'No creations found' 
                  : `Showing ${filteredProducts.length} ${filteredProducts.length === 1 ? 'creation' : 'creations'}`
                }
              </span>
              <div className="sort-select-wrap">
                <label htmlFor="sortSelect">Sort by:</label>
                <select 
                  id="sortSelect" 
                  className="sort-select"
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  aria-label="Sort products options"
                >
                  <option value="popular">Best Sellers</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Product Card Grid */}
            {filteredProducts.length === 0 ? (
              <div className="empty-shop-results">
                <h3>No designs match your criteria</h3>
                <p>Try clearing your active filters or range limit to explore our catalog.</p>
              </div>
            ) : (
              <div className="shop-products-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
