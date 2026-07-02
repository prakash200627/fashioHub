import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { cart, cartTotal, clearCart, showToast, addOrder } = useCart();
  const navigate = useNavigate();

  // Redirect if cart is empty and order not placed yet
  useEffect(() => {
    if (cart.length === 0 && !isSuccess) {
      navigate('/shop');
    }
  }, [cart]);

  // Form states
  const [shippingInfo, setShippingInfo] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    phone: ''
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0); // 0 or percentage/amount

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStep, setSubmitStep] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderReceipt, setOrderReceipt] = useState(null);

  // Pricing calculations
  const appliedDiscount = Math.round(cartTotal * discount);
  const shipping = cartTotal - appliedDiscount > 10000 ? 0 : 250;
  const tax = Math.round((cartTotal - appliedDiscount) * 0.05);
  const grandTotal = cartTotal - appliedDiscount + shipping + tax;

  // Handle promo code entry
  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'WELCOME10') {
      setDiscount(0.10); // 10% off
      showToast('Promo code WELCOME10 applied! 10% discount subtracted.', 'success');
    } else {
      showToast('Invalid promo code. Try "WELCOME10".', 'error');
    }
  };

  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;

    // Simple formatter masks
    let formattedValue = value;
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim().substr(0, 19);
    } else if (name === 'expiry') {
      // Allow only digits and slashes to let the user type formats like 25/2 or 2/25 freely
      formattedValue = value.replace(/[^\d/]/g, '').substr(0, 5);
    } else if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').substr(0, 3);
    }

    setPaymentInfo((prev) => ({ ...prev, [name]: formattedValue }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};

    // Shipping validates
    if (!shippingInfo.name.trim()) newErrors.name = 'Full name is required.';
    if (!shippingInfo.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(shippingInfo.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!shippingInfo.address.trim()) newErrors.address = 'Street address is required.';
    if (!shippingInfo.city.trim()) newErrors.city = 'City is required.';
    if (!shippingInfo.postalCode.trim()) {
      newErrors.postalCode = 'Postal code is required.';
    } else if (!/^\d{6}$/.test(shippingInfo.postalCode.trim())) {
      newErrors.postalCode = 'Please enter a valid 6-digit postal code.';
    }
    if (!shippingInfo.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!/^[0-9+\s-]{10,15}$/.test(shippingInfo.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number.';
    }

    // Payment validates
    const cardDigits = paymentInfo.cardNumber.replace(/\s/g, '');
    if (!cardDigits) {
      newErrors.cardNumber = 'Card number is required.';
    } else if (cardDigits.length !== 16) {
      newErrors.cardNumber = 'Please enter a valid 16-digit card number.';
    }

    // Expiry Auto-Formatting & Validation
    let expiryVal = paymentInfo.expiry.trim();
    const parts = expiryVal.split('/');
    if (parts.length === 2) {
      const p1 = parseInt(parts[0], 10);
      const p2 = parseInt(parts[1], 10);
      if (!isNaN(p1) && !isNaN(p2)) {
        // If YY/MM format (e.g. 25/2 or 25/02), re-format to MM/YY (02/25)
        if (p1 > 12 && p2 <= 12 && p2 > 0) {
          const mm = String(p2).padStart(2, '0');
          const yy = String(p1).slice(-2);
          expiryVal = `${mm}/${yy}`;
        }
        // If MM/YY but M/YY (e.g. 2/25 or 02/25), pad month
        else if (p1 <= 12 && p1 > 0 && p2 > 0) {
          const mm = String(p1).padStart(2, '0');
          const yy = String(p2).padStart(2, '0').slice(-2);
          expiryVal = `${mm}/${yy}`;
        }
      }
    }

    // Save corrected format back to state so it renders correctly in the input box
    if (expiryVal !== paymentInfo.expiry) {
      setPaymentInfo(prev => ({ ...prev, expiry: expiryVal }));
    }

    if (!expiryVal) {
      newErrors.expiry = 'Expiration date is required.';
    } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryVal)) {
      newErrors.expiry = 'Use MM/YY format (01-12/YY).';
    }

    if (!paymentInfo.cvv) {
      newErrors.cvv = 'CVV is required.';
    } else if (paymentInfo.cvv.length !== 3) {
      newErrors.cvv = 'Enter 3-digit CVV.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please fix the errors on the form.', 'error');
      return;
    }

    // Begin Submission Simulation
    setIsSubmitting(true);
    setSubmitStep('Securing payment tunnel...');

    setTimeout(() => {
      setSubmitStep('Verifying stock allocation...');

      setTimeout(() => {
        setSubmitStep('Authorizing credit transaction...');

        setTimeout(() => {
          // Complete order
          const receipt = {
            orderNumber: `FH-${Math.floor(100000 + Math.random() * 900000)}`,
            items: [...cart],
            total: grandTotal,
            shipping: shipping,
            tax: tax,
            discount: appliedDiscount,
            subtotal: cartTotal,
            address: shippingInfo
          };

          addOrder(receipt);
          setOrderReceipt(receipt);
          setIsSubmitting(false);
          setIsSuccess(true);
          clearCart(); // Reset cart state
          showToast('Order confirmed successfully!', 'success');
        }, 1000);

      }, 1000);

    }, 1000);
  };

  if (isSuccess && orderReceipt) {
    return (
      <section className="section-tight">
        <div className="container" style={{ maxWidth: '600px' }}>
          <div className="contact-form-card text-center reveal-element revealed" style={{ padding: '4rem 3rem' }}>

            {/* Checkmark */}
            <div style={{ color: 'var(--accent-gold)', marginBottom: '1.5rem' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>

            <h1 className="error-title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Order Confirmed</h1>
            <p className="section-desc" style={{ marginBottom: '2.5rem' }}>
              Thank you for shopping at FashionHub. Your order has been placed successfully.
            </p>

            {/* Receipt Summary Card */}
            <div style={{
              textAlign: 'left',
              backgroundColor: 'var(--bg-secondary)',
              padding: '2rem',
              marginBottom: '3rem',
              border: '1px solid var(--border-color)'
            }}>
              <h3 style={{ fontSize: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1rem', fontFamily: 'var(--font-sans)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Receipt Details
              </h3>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Order Number:</span>
                <strong>{orderReceipt.orderNumber}</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Ship To:</span>
                <strong>{orderReceipt.address.name}</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '1rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Address:</span>
                <strong style={{ textAlign: 'right' }}>{orderReceipt.address.address}, {orderReceipt.address.city}</strong>
              </div>

              {/* Items List */}
              <div style={{ borderTop: '1px dashed var(--border-color)', borderBottom: '1px dashed var(--border-color)', padding: '1rem 0', margin: '1rem 0' }}>
                {orderReceipt.items.map((item) => (
                  <div
                    key={`${item.id}-${item.size}-${item.color}`}
                    style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem' }}
                  >
                    <span>{item.name} ({item.size}/{item.color}) x{item.quantity}</span>
                    <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Subtotal:</span>
                <span>₹{orderReceipt.subtotal.toLocaleString('en-IN')}</span>
              </div>
              {orderReceipt.discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--success)' }}>
                  <span>Promo Discount:</span>
                  <span>-₹{orderReceipt.discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Shipping:</span>
                <span>{orderReceipt.shipping === 0 ? 'Free' : `₹${orderReceipt.shipping}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>GST (5%):</span>
                <span>₹{orderReceipt.tax.toLocaleString('en-IN')}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', fontWeight: 700, borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem' }}>
                <span>Paid Total:</span>
                <span>₹{orderReceipt.total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <Link to="/shop" className="btn btn-primary btn-full">
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-tight">
      <div className="container">

        {/* Title */}
        <div className="section-title-wrap">
          <span className="section-subtitle">Secure Gateway</span>
          <h1 className="section-title">Demo Checkout</h1>
        </div>

        <div className="cart-page-layout">
          {/* Left Column: Forms */}
          <div className="contact-form-card" style={{ padding: '3rem' }}>
            <form onSubmit={handleSubmit} noValidate>

              <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                Shipping Address
              </h3>

              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  className={`form-control ${errors.name ? 'input-error' : ''}`}
                  placeholder="E.g. Ananya Reddy"
                  value={shippingInfo.name}
                  onChange={handleShippingChange}
                />
                {errors.name && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.name}</span>}
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    className={`form-control ${errors.email ? 'input-error' : ''}`}
                    placeholder="ananya@domain.com"
                    value={shippingInfo.email}
                    onChange={handleShippingChange}
                  />
                  {errors.email && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    className={`form-control ${errors.phone ? 'input-error' : ''}`}
                    placeholder="+91 98765 43210"
                    value={shippingInfo.phone}
                    onChange={handleShippingChange}
                  />
                  {errors.phone && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.phone}</span>}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label className="form-label">Street Address *</label>
                  <input
                    type="text"
                    name="address"
                    className={`form-control ${errors.address ? 'input-error' : ''}`}
                    placeholder="House No., Street Name, Area"
                    value={shippingInfo.address}
                    onChange={handleShippingChange}
                  />
                  {errors.address && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.address}</span>}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <input
                    type="text"
                    name="city"
                    className={`form-control ${errors.city ? 'input-error' : ''}`}
                    placeholder="E.g. Hyderabad"
                    value={shippingInfo.city}
                    onChange={handleShippingChange}
                  />
                  {errors.city && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Postal / ZIP Code *</label>
                  <input
                    type="text"
                    name="postalCode"
                    className={`form-control ${errors.postalCode ? 'input-error' : ''}`}
                    placeholder="E.g. 500034"
                    value={shippingInfo.postalCode}
                    onChange={handleShippingChange}
                  />
                  {errors.postalCode && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.postalCode}</span>}
                </div>
              </div>

              <h3 style={{ fontSize: '1.4rem', marginTop: '3rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                Payment Method (Simulated)
              </h3>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Enter any dummy card details. This page does not transfer card data.
              </p>

              <div className="form-group">
                <label className="form-label">Card Number *</label>
                <input
                  type="text"
                  name="cardNumber"
                  className={`form-control ${errors.cardNumber ? 'input-error' : ''}`}
                  placeholder="4111 2222 3333 4444"
                  value={paymentInfo.cardNumber}
                  onChange={handlePaymentChange}
                />
                {errors.cardNumber && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.cardNumber}</span>}
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">Expiration Date *</label>
                  <input
                    type="text"
                    name="expiry"
                    className={`form-control ${errors.expiry ? 'input-error' : ''}`}
                    placeholder="MM/YY"
                    value={paymentInfo.expiry}
                    onChange={handlePaymentChange}
                  />
                  {errors.expiry && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.expiry}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">CVV *</label>
                  <input
                    type="password"
                    name="cvv"
                    className={`form-control ${errors.cvv ? 'input-error' : ''}`}
                    placeholder="123"
                    value={paymentInfo.cvv}
                    onChange={handlePaymentChange}
                  />
                  {errors.cvv && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.cvv}</span>}
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-full"
                style={{ marginTop: '2rem' }}
              >
                Place Simulated Order
              </button>
            </form>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="order-summary-card">
            <h2 className="summary-title" style={{ fontSize: '1.4rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              Order Review
            </h2>

            {/* Items list scroll */}
            <div style={{ maxHeight: '220px', overflowY: 'auto', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.size}-${item.color}`}
                  style={{ display: 'flex', gap: '1rem', padding: '1rem 0' }}
                >
                  <img src={item.image} alt={item.name} style={{ width: '50px', height: '66px', objectFit: 'cover' }} />
                  <div style={{ flexGrow: 1, fontSize: '0.85rem' }}>
                    <h4 style={{ fontFamily: 'var(--font-sans)', fontWeight: 500 }}>{item.name}</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                      Size: {item.size} | Color: {item.color}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.25rem' }}>
                      <span>Qty: {item.quantity}</span>
                      <strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Promo Code box */}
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

            <div className="summary-row total-row" style={{ paddingTop: '1.5rem' }}>
              <span>Grand Total</span>
              <span>₹{grandTotal.toLocaleString('en-IN')}</span>
            </div>
          </aside>
        </div>

      </div>

      {/* Submission progress overlay modal */}
      {isSubmitting && (
        <div className="lightbox-modal active" style={{ backgroundColor: 'rgba(30, 26, 23, 0.85)' }}>
          <div className="text-center" style={{ color: 'var(--white)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
            {/* Spinning ring */}
            <div style={{
              width: '50px',
              height: '50px',
              border: '3px solid rgba(255, 255, 255, 0.2)',
              borderTopColor: 'var(--accent-gold)',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
            <style>{`
              @keyframes spin {
                to { transform: rotate(360deg); }
              }
            `}</style>
            <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.2rem', fontWeight: 500 }}>{submitStep}</h3>
          </div>
        </div>
      )}
    </section>
  );
}
