import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, cartCount, cartTotal, updateQuantity, removeFromCart, showToast } = useCart();
  const navigate = useNavigate();

  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    navigate('/checkout');
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'WELCOME10') {
      setDiscount(0.10);
      showToast('Promo code WELCOME10 applied! 10% discount subtracted.', 'success');
    } else {
      showToast('Invalid promo code. Try "WELCOME10".', 'error');
    }
  };

  const appliedDiscount = Math.round(cartTotal * discount);
  const shipping = (cartTotal - appliedDiscount) > 10000 ? 0 : 250;
  const tax = Math.round((cartTotal - appliedDiscount) * 0.05);
  const grandTotal = cartTotal - appliedDiscount + shipping + tax;

  return (
    <section className="section-tight">
      <div className="container" id="cartPageContainer">
        
        {/* Title */}
        <div className="section-title-wrap">
          <span className="section-subtitle">Shopping Bag</span>
          <h1 className="section-title">
            Your Bag 
            <span style={{ 
              fontWeight: 400, 
              fontFamily: 'var(--font-sans)', 
              color: 'var(--text-secondary)', 
              fontSize: '1.5rem', 
              marginLeft: '0.5rem' 
            }}>
              ({cartCount} {cartCount === 1 ? 'item' : 'items'})
            </span>
          </h1>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart-page">
            <h2>Your Bag is Empty</h2>
            <p>Discover our range of handcrafted clothing and premium traditional silhouettes.</p>
            <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="cart-page-layout">
            
            {/* Left Column: Items List */}
            <div className="cart-items-column">
              {cart.map((item) => (
                <div 
                  key={`${item.id}-${item.size}-${item.color}`}
                  className="cart-page-item"
                >
                  <div className="cart-item-info">
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-details">
                      <h3>
                        <Link to={`/product/${item.id}`}>{item.name}</Link>
                      </h3>
                      <p className="cart-item-category">{item.category}</p>
                      <div className="cart-item-meta-row">
                        <span><strong>Size:</strong> {item.size}</span>
                        <span><strong>Color:</strong> {item.color}</span>
                      </div>
                      <button 
                        className="cart-item-remove-btn"
                        onClick={() => removeFromCart(item.id, item.size, item.color)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-pricing-qty">
                    <div className="quantity-selector">
                      <button 
                        className="qty-btn qty-minus"
                        onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span className="qty-val">{item.quantity}</span>
                      <button 
                        className="qty-btn qty-plus"
                        onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    
                    <div className="cart-item-price-col">
                      <span className="unit-price-label">Price: ₹{item.price.toLocaleString('en-IN')}</span>
                      <span className="total-item-price">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Order Summary */}
            <aside className="order-summary-card">
              <h2 className="summary-title">Order Summary</h2>
              
              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <input 
                  type="text" 
                  placeholder="Promo Code (WELCOME10)" 
                  className="form-control"
                  style={{ flexGrow: 1, padding: '0.5rem', fontSize: '0.85rem', borderBottom: '1px solid var(--border-dark)' }}
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <button type="submit" className="btn btn-secondary btn-sm" style={{ padding: '0.5rem 1rem' }}>
                  Apply
                </button>
              </form>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>

              {discount > 0 && (
                <div className="summary-row" style={{ color: 'var(--success)' }}>
                  <span>Discount (10%)</span>
                  <span>-₹{appliedDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}
              
              <div className="summary-row">
                <span>Estimated Shipping</span>
                <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
              </div>
              
              <div className="summary-row">
                <span>GST (5%)</span>
                <span>₹{tax.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="summary-row total-row">
                <span>Total</span>
                <span>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>

              <p className="drawer-footer-note" style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                Taxes and shipping are calculated based on your location.
              </p>
              
              <button 
                className="btn btn-primary btn-full"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>
              <Link 
                to="/shop" 
                className="btn btn-secondary btn-full text-center" 
                style={{ marginTop: '0.75rem' }}
              >
                Continue Shopping
              </Link>
            </aside>

          </div>
        )}

      </div>
    </section>
  );
}
