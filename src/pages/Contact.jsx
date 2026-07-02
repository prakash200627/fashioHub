import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function Contact() {
  const { showToast } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'general',
    message: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name.';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email.';
    } else {
      const emailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      if (!emailRegex.test(formData.email.toLowerCase())) {
        newErrors.email = 'Please enter a valid email address.';
      }
    }

    if (formData.phone.trim()) {
      const phoneRegex = /^[0-9+\s-]{10,15}$/;
      if (!phoneRegex.test(formData.phone.trim())) {
        newErrors.phone = 'Please enter a valid phone number.';
      }
    }

    if (!formData.message.trim()) newErrors.message = 'Please write a message.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      // Find first error message and show toast
      const firstError = Object.values(errors)[0] || 'Please fill in all required fields.';
      showToast(firstError, 'error');
      return;
    }

    showToast('Message received! Our customer concierge will contact you shortly.', 'success');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'general',
      message: ''
    });
  };

  return (
    <section className="section">
      <div className="container">
        
        {/* Title */}
        <div className="section-title-wrap">
          <span className="section-subtitle">Reach Our Studio</span>
          <h1 className="section-title">Studio Consultations</h1>
          <p className="section-desc">Query order statuses, book private studio sizing fittings, or discuss bespoke bridal design custom looms.</p>
        </div>

        <div className="contact-layout">
          
          {/* Info Side */}
          <div className="contact-info">
            
            <div className="contact-info-block">
              <h3>Studio Address</h3>
              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="contact-info-item-details">
                    <h4>The Hyderabad Atelier</h4>
                    <p>Road No. 10, Banjara Hills,<br />Hyderabad, Telangana, 500034<br />India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-info-block">
              <h3>Concierge Contact</h3>
              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="contact-info-item-details">
                    <h4>Client Hotline</h4>
                    <p>+91 40 4920 1832</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-item-details">
                    <h4>Studio Email</h4>
                    <p>concierge@fashionhub.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-info-block">
              <h3>Studio Hours</h3>
              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="contact-info-item-details">
                    <h4>Monday — Saturday</h4>
                    <p>11:00 AM — 8:00 PM IST</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-item-details">
                    <h4>Sundays</h4>
                    <p>Private Appointments Only</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Form Side */}
          <div className="contact-form-card">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    className={`form-control ${errors.name ? 'input-error' : ''}`} 
                    placeholder="E.g. Ananya Reddy" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    className={`form-control ${errors.email ? 'input-error' : ''}`} 
                    placeholder="E.g. ananya@domain.com" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="phone" className="form-label">Phone Number (Optional)</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className={`form-control ${errors.phone ? 'input-error' : ''}`} 
                    placeholder="E.g. +91 98765 43210" 
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="subject" className="form-label">Purpose of Query</label>
                  <select 
                    id="subject" 
                    className="form-control" 
                    value={formData.subject}
                    onChange={handleChange}
                    aria-label="Reason for contact"
                  >
                    <option value="general">General Studio Query</option>
                    <option value="order">Loom Order Status</option>
                    <option value="bespoke">Bespoke Design Fitting</option>
                    <option value="press">Press & Collaborations</option>
                  </select>
                </div>
              </div>

              <div className="form-group full-width">
                <label htmlFor="message" className="form-label">Your Message *</label>
                <textarea 
                  id="message" 
                  className={`form-control ${errors.message ? 'input-error' : ''}`} 
                  placeholder="Tell us how we can assist you..." 
                  value={formData.message}
                  onChange={handleChange}
                  required 
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
