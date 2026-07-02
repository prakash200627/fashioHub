import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Account() {
  const { orders } = useCart();
  const [activeOrderNum, setActiveOrderNum] = useState(null);

  // Extract latest order info if available to personalize profile
  const latestOrder = orders.length > 0 ? orders[0] : null;
  const profileName = latestOrder ? latestOrder.address.name : 'Ananya Reddy';
  const profileEmail = latestOrder ? latestOrder.address.email : 'ananya@domain.com';
  const profilePhone = latestOrder ? latestOrder.address.phone : '+91 98765 43210';
  const profileAddress = latestOrder 
    ? `${latestOrder.address.address}, ${latestOrder.address.city} - ${latestOrder.address.postalCode}`
    : 'Banjara Hills, Road No. 10, Hyderabad, Telangana';

  const toggleOrderDetails = (orderNum) => {
    setActiveOrderNum(activeOrderNum === orderNum ? null : orderNum);
  };

  return (
    <section className="section-tight">
      <div className="container">
        
        {/* Title */}
        <div className="section-title-wrap">
          <span className="section-subtitle">Client Portal</span>
          <h1 className="section-title">My Account</h1>
        </div>

        <div className="contact-layout" style={{ gap: '3rem' }}>
          
          {/* Left Column: Profile Card */}
          <div className="contact-info" style={{ backgroundColor: 'var(--bg-secondary)', padding: '2.5rem', border: '1px solid var(--border-color)', height: 'fit-content' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '2rem' }}>
              {/* User Monogram Avatar */}
              <div style={{ 
                width: '72px', 
                height: '72px', 
                borderRadius: '50%', 
                backgroundColor: 'var(--accent-gold)', 
                color: 'var(--bg-primary)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '1.75rem', 
                fontFamily: 'var(--font-serif)',
                fontWeight: 600,
                marginBottom: '1rem',
                boxShadow: 'var(--shadow-sm)'
              }}>
                {profileName.split(' ').map(n => n[0]).join('')}
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                {profileName}
              </h2>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Premium Guild Member</span>
            </div>

            <div className="contact-info-block" style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent-gold)' }}>Email Address</h3>
              <p style={{ fontSize: '0.95rem' }}>{profileEmail}</p>
            </div>

            <div className="contact-info-block" style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent-gold)' }}>Contact Number</h3>
              <p style={{ fontSize: '0.95rem' }}>{profilePhone}</p>
            </div>

            <div className="contact-info-block" style={{ marginBottom: '0' }}>
              <h3 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent-gold)' }}>Primary Shipping Address</h3>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>{profileAddress}</p>
            </div>

          </div>

          {/* Right Column: Orders History */}
          <div className="contact-form-card" style={{ flexGrow: 1, padding: '3rem', boxShadow: 'none' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
              Order History
            </h2>

            {orders.length === 0 ? (
              <div className="text-center" style={{ padding: '3rem 0' }}>
                <div style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-sans)', fontWeight: 500, marginBottom: '0.5rem' }}>No orders placed yet</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                  Your simulated orders and receipts will show up here after checking out.
                </p>
                <Link to="/shop" className="btn btn-primary btn-sm">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {orders.map((order) => {
                  const isOpen = activeOrderNum === order.orderNumber;
                  return (
                    <div 
                      key={order.orderNumber}
                      style={{ 
                        border: '1px solid var(--border-color)', 
                        borderRadius: '4px',
                        overflow: 'hidden'
                      }}
                    >
                      {/* Accordion Trigger Header */}
                      <div 
                        onClick={() => toggleOrderDetails(order.orderNumber)}
                        style={{ 
                          padding: '1.5rem', 
                          backgroundColor: 'var(--bg-secondary)', 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          alignItems: 'center',
                          cursor: 'pointer',
                          userSelect: 'none'
                        }}
                      >
                        <div>
                          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>
                            Order Placed: {order.date}
                          </span>
                          <strong style={{ fontSize: '1.1rem', fontFamily: 'var(--font-sans)' }}>{order.orderNumber}</strong>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                          <div style={{ textAlign: 'right' }}>
                            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', display: 'block' }}>Total Paid</span>
                            <strong style={{ fontSize: '1.1rem' }}>₹{order.total.toLocaleString('en-IN')}</strong>
                          </div>
                          
                          <span style={{ 
                            padding: '0.25rem 0.75rem', 
                            fontSize: '0.75rem', 
                            fontWeight: 600, 
                            textTransform: 'uppercase', 
                            backgroundColor: 'rgba(201, 166, 107, 0.15)', 
                            color: 'var(--accent-gold)',
                            borderRadius: '50px'
                          }}>
                            {order.status}
                          </span>

                          <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            width="18" 
                            height="18" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="1.5" 
                            viewBox="0 0 24 24"
                            style={{ 
                              transform: isOpen ? 'rotate(180deg)' : 'none', 
                              transition: 'transform 0.25s ease' 
                            }}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                          </svg>
                        </div>
                      </div>

                      {/* Accordion Content Body */}
                      {isOpen && (
                        <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
                          <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                            Items List
                          </h4>
                          
                          {/* Items details */}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                            {order.items.map((item) => (
                              <div 
                                key={`${item.id}-${item.size}-${item.color}`}
                                style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}
                              >
                                <img src={item.image} alt={item.name} style={{ width: '45px', height: '60px', objectFit: 'cover' }} />
                                <div style={{ flexGrow: 1, fontSize: '0.85rem' }}>
                                  <h5 style={{ fontFamily: 'var(--font-sans)', fontWeight: 500 }}>
                                    <Link to={`/product/${item.id}`} style={{ color: 'var(--text-dark)' }}>{item.name}</Link>
                                  </h5>
                                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginTop: '0.15rem' }}>
                                    Size: {item.size} | Color: {item.color} | Qty: {item.quantity}
                                  </p>
                                </div>
                                <strong style={{ fontSize: '0.9rem' }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
                              </div>
                            ))}
                          </div>

                          <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '0.75rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                            Shipping Summary
                          </h4>
                          <p style={{ fontSize: '0.9rem', color: 'var(--text-dark)', lineHeight: '1.6' }}>
                            <strong>{order.address.name}</strong><br />
                            {order.address.address}<br />
                            {order.address.city} - {order.address.postalCode}<br />
                            Phone: {order.address.phone}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
