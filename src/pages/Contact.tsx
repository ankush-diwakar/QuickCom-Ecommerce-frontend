import { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    category: 'general'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Contact QuickCom</h1>
        <p className="page-subtitle">
          We're here to help! Reach out to us for any questions, support, or feedback.
        </p>
      </div>
      
      <div className="contact-grid">
        
        {/* Contact Information */}
        <div className="contact-info-section">
          <h2 className="section-title">Get in Touch</h2>
          
          <div className="contact-methods">
            <div className="contact-method">
              <div className="method-icon">📞</div>
              <div className="method-info">
                <h3>Call Us</h3>
                <p className="method-primary">1-800-QUICKCOM</p>
                <p className="method-secondary">Available 24/7 for customer support</p>
              </div>
            </div>

            <div className="contact-method">
              <div className="method-icon">💬</div>
              <div className="method-info">
                <h3>Live Chat</h3>
                <p className="method-primary">Chat with our support team</p>
                <p className="method-secondary">Instant help, average response: 2 minutes</p>
                <button className="chat-btn">Start Chat</button>
              </div>
            </div>

            <div className="contact-method">
              <div className="method-icon">✉️</div>
              <div className="method-info">
                <h3>Email Support</h3>
                <p className="method-primary">support@quickcom.com</p>
                <p className="method-secondary">Response within 4-6 hours</p>
              </div>
            </div>

            <div className="contact-method">
              <div className="method-icon">📍</div>
              <div className="method-info">
                <h3>Visit Us</h3>
                <p className="method-primary">QuickCom Headquarters</p>
                <p className="method-secondary">
                  123 Commerce Street<br/>
                  San Francisco, CA 94107<br/>
                  United States
                </p>
              </div>
            </div>
          </div>

          <div className="business-hours">
            <h3>Customer Support Hours</h3>
            <div className="hours-grid">
              <div className="hours-item">
                <span>Monday - Friday</span>
                <span>24/7</span>
              </div>
              <div className="hours-item">
                <span>Saturday - Sunday</span>
                <span>24/7</span>
              </div>
              <div className="hours-item">
                <span>Holidays</span>
                <span>24/7</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-section">
          <h2 className="section-title">Send us a Message</h2>
          
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input" 
                  placeholder="Enter your full name" 
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input" 
                  placeholder="your.email@example.com" 
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <select 
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="form-input"
              >
                <option value="general">General Inquiry</option>
                <option value="order">Order Support</option>
                <option value="returns">Returns & Refunds</option>
                <option value="technical">Technical Support</option>
                <option value="business">Business Inquiries</option>
                <option value="partnership">Partnership Opportunities</option>
                <option value="media">Media & Press</option>
                <option value="feedback">Feedback & Suggestions</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Subject *</label>
              <input 
                type="text" 
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="form-input" 
                placeholder="Brief description of your inquiry" 
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Message *</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="form-input form-textarea" 
                placeholder="Please provide details about your inquiry. For order-related questions, include your order number."
                rows={6}
                required
              />
            </div>
            
            <button type="submit" className="btn-primary form-submit">
              Send Message
            </button>

            <p className="form-note">
              * Required fields. We typically respond within 4-6 hours during business hours.
            </p>
          </form>
        </div>
      </div>

      {/* Help Center Section */}
      <div className="help-center-section">
        <h2 className="section-title">Quick Help</h2>
        <p>Need immediate assistance? Check out these popular resources:</p>
        
        <div className="help-links">
          <a href="/faq" className="help-link">
            <div className="help-icon">❓</div>
            <div className="help-content">
              <h3>FAQ</h3>
              <p>Find answers to common questions</p>
            </div>
          </a>

          <a href="/orders" className="help-link">
            <div className="help-icon">📦</div>
            <div className="help-content">
              <h3>Track Order</h3>
              <p>Check your order status and tracking</p>
            </div>
          </a>

          <a href="/returns" className="help-link">
            <div className="help-icon">↩️</div>
            <div className="help-content">
              <h3>Returns</h3>
              <p>Start a return or exchange</p>
            </div>
          </a>

          <a href="/account" className="help-link">
            <div className="help-icon">👤</div>
            <div className="help-content">
              <h3>Account Help</h3>
              <p>Manage your account settings</p>
            </div>
          </a>
        </div>
      </div>

      {/* Social Media */}
      <div className="social-section">
        <h2 className="section-title">Connect with Us</h2>
        <p>Follow us on social media for the latest updates, deals, and customer stories</p>
        
        <div className="social-links">
          <a href="#" className="social-link facebook">
            <span className="social-icon">📘</span>
            <span>Facebook</span>
          </a>
          <a href="#" className="social-link twitter">
            <span className="social-icon">🐦</span>
            <span>Twitter</span>
          </a>
          <a href="#" className="social-link instagram">
            <span className="social-icon">📷</span>
            <span>Instagram</span>
          </a>
          <a href="#" className="social-link linkedin">
            <span className="social-icon">💼</span>
            <span>LinkedIn</span>
          </a>
          <a href="#" className="social-link youtube">
            <span className="social-icon">📺</span>
            <span>YouTube</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
