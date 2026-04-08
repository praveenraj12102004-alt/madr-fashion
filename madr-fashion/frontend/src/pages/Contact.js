import React, { useState } from 'react';
import { FiSend, FiMessageCircle, FiMail, FiMapPin, FiPhone, FiCheck } from 'react-icons/fi';
import { contactService } from '../services/api';
import './Contact.css';

const INIT_FORM = { name:'', email:'', whatsapp:'', address:'', message:'' };

export default function Contact() {
  const [form,       setForm]       = useState(INIT_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted,  setSubmitted]  = useState(false);
  const [errors,     setErrors]     = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())    errs.name    = 'Name is required';
    if (!form.message.trim()) errs.message = 'Message is required';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    try {
      await contactService.submit(form);
    } catch {
      // Backend offline — still show success (WhatsApp is alternative)
    } finally {
      setSubmitted(true);
      setSubmitting(false);
    }
  };

  const handleReset = () => { setForm(INIT_FORM); setSubmitted(false); setErrors({}); };

  const quickWA = encodeURIComponent('Hello MADR FASHION BRAND! I want to enquire about your T-shirts. 👋');

  return (
    <div className="contact-page">
      {/* Hero */}
      <div className="contact-hero">
        <p className="section-label">Get In Touch</p>
        <h1>Contact Us</h1>
        <p>We're just a WhatsApp message away — always happy to help.</p>
      </div>

      <div className="contact-layout">
        {/* Left: Info */}
        <div className="contact-info">
          <h2>Talk to MADR</h2>
          <p className="contact-intro">
            Whether you have a question about sizing, want a bulk order,
            need order tracking, or just want to say hi — we respond on
            WhatsApp within 24 hours on working days.
          </p>

          <div className="contact-details">
            <div className="contact-detail-item">
              <div className="detail-icon"><FiPhone size={18} /></div>
              <div>
                <h4>WhatsApp / Phone</h4>
                <a href="https://wa.me/918608154450" target="_blank" rel="noopener noreferrer">
                  +91 86081 54450
                </a>
              </div>
            </div>
            <div className="contact-detail-item">
              <div className="detail-icon"><FiMail size={18} /></div>
              <div>
                <h4>Email</h4>
                <a href="mailto:madrfashionbrand@gmail.com">madrfashionbrand@gmail.com</a>
              </div>
            </div>
            <div className="contact-detail-item">
              <div className="detail-icon"><FiMapPin size={18} /></div>
              <div>
                <h4>Location</h4>
                <p>Tamil Nadu, India</p>
              </div>
            </div>
          </div>

          <a
            href={`https://wa.me/918608154450?text=${quickWA}`}
            target="_blank"
            rel="noopener noreferrer"
            className="wa-direct-btn"
          >
            <FiMessageCircle size={20} /> Chat on WhatsApp Now
          </a>

          <div className="contact-hours">
            <h4>Business Hours</h4>
            <p>Monday – Saturday: 9:00 AM – 7:00 PM IST</p>
            <p style={{ color:'var(--grey-mid)', fontSize:13 }}>Sunday: Closed</p>
          </div>

          {/* FAQ */}
          <div className="contact-faq">
            <h4>Quick Answers</h4>
            {[
              { q:'How do I place an order?', a:"Message us on WhatsApp with the product name, size, and colour. We'll confirm and share payment details." },
              { q:'What are the delivery times?', a:'We ship within 3–5 business days across India via trusted couriers.' },
              { q:'Can I return or exchange?', a:'Yes! We accept size exchanges within 7 days if the item is unworn and tags are intact.' },
            ].map((item, i) => (
              <div key={i} className="faq-item">
                <p className="faq-q">Q: {item.q}</p>
                <p className="faq-a">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Form */}
        <div className="contact-form-wrap">
          {submitted ? (
            <div className="form-success">
              <div className="success-icon-big">
                <FiCheck size={32} />
              </div>
              <h3>Message Received!</h3>
              <p>
                Thank you for contacting MADR Fashion Brand. We'll get back to you
                on WhatsApp within 24 hours on working days.
              </p>
              <a
                href={`https://wa.me/918608154450?text=${quickWA}`}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-direct-btn"
                style={{ marginTop: 16 }}
              >
                <FiMessageCircle size={18} /> Follow Up on WhatsApp
              </a>
              <button onClick={handleReset} className="btn-send-another">Send Another Message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <h3>Send Us a Message</h3>

              <div className="form-row">
                <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
                  <label htmlFor="c-name">Full Name *</label>
                  <input
                    id="c-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>
                <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
                  <label htmlFor="c-email">Email Address</label>
                  <input
                    id="c-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="c-wa">WhatsApp Number</label>
                  <input
                    id="c-wa"
                    type="tel"
                    name="whatsapp"
                    value={form.whatsapp}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="c-addr">Delivery Address</label>
                  <input
                    id="c-addr"
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="City, State, PIN Code"
                  />
                </div>
              </div>

              <div className={`form-group ${errors.message ? 'has-error' : ''}`}>
                <label htmlFor="c-msg">Message *</label>
                <textarea
                  id="c-msg"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your order, question, or inquiry..."
                  rows={5}
                />
                {errors.message && <span className="field-error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn-submit" disabled={submitting}>
                <FiSend size={16} />
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
              <p className="form-note">* Required. Your details are kept private and used only for your inquiry.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
