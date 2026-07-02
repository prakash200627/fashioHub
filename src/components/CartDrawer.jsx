import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    cartCount, 
    cartTotal, 
    updateQuantity, 
    removeFromCart, 
    showToast 
  } = useCart();
  
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <>
      {/* Drawer Overlay */}
      <div 
        className={`cart-drawer-overlay ${isCartOpen ? 'active' : ''}`} 
        onClick={() => setIsCartOpen(false)}
      ></div>

      {/* Drawer Container */}
      <div className={`cart-drawer ${isCartOpen ? 'active' : ''}`}>
        <div className="drawer-header">
          <h3>Shopping Bag (<span className="cart-count-val">{cartCount}</span>)</h3>
          <button onClick={() => setIsCartOpen(false)} aria-label="Close Shopping Bag">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="empty-drawer-cart">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p>Your shopping bag is empty</p>
              <button 
                onClick={() => { setIsCartOpen(false); navigate('/shop'); }} 
                className="btn btn-primary btn-sm"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div 
                key={`${item.id}-${item.size}-${item.color}`}
                className="drawer-cart-item"
              >
                <img src={item.image} alt={item.name} className="drawer-item-img" />
                <div className="drawer-item-details">
                  <div className="drawer-item-header">
                    <h4 className="drawer-item-name">{item.name}</h4>
                    <button 
                      className="drawer-item-remove" 
                      onClick={() => removeFromCart(item.id, item.size, item.color)}
                      aria-label="Remove item"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <p className="drawer-item-meta">
                    Size: <span>{item.size}</span> &nbsp;|&nbsp; Color: <span>{item.color}</span>
                  </p>
                  <div className="drawer-item-actions">
                    <div className="quantity-selector-sm">
                      <button 
                        className="qty-btn qty-minus" 
                        onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="qty-val">{item.quantity}</span>
                      <button 
                        className="qty-btn qty-plus" 
                        onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <span className="drawer-item-price">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="drawer-footer">
          <div class="drawer-subtotal">
            <span>Subtotal:</span>
            <span>₹{cartTotal.toLocaleString('en-IN')}</span>
          </div>
          <p className="drawer-footer-note">Taxes and shipping calculated at checkout.</p>
          <div className="drawer-actions">
            <Link 
              to="/cart" 
              onClick={() => setIsCartOpen(false)} 
              className="btn btn-secondary btn-full text-center"
            >
              View Full Bag
            </Link>
            <button 
              onClick={handleCheckout} 
              className="btn btn-primary btn-full"
              disabled={cart.length === 0}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
