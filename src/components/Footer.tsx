import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-main">
          <div className="footer-brand">
            <h2 className="footer-logo">QuickCom</h2>
            <p className="footer-tagline">
              Your trusted partner for premium products and exceptional shopping experiences
            </p>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <h3 className="footer-column-title">Shop</h3>
              <ul className="footer-list">
                <li><a href="/products" className="footer-link">All Products</a></li>
                <li><a href="/products" className="footer-link">Electronics</a></li>
                <li><a href="/products" className="footer-link">Fashion</a></li>
                <li><a href="/products" className="footer-link">Jewelry</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3 className="footer-column-title">Support</h3>
              <ul className="footer-list">
                <li><a href="/faq" className="footer-link">Help Center</a></li>
                <li><a href="/contact" className="footer-link">Contact Us</a></li>
                <li><a href="#" className="footer-link">Shipping Info</a></li>
                <li><a href="#" className="footer-link">Returns</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3 className="footer-column-title">QuickCom</h3>
              <ul className="footer-list">
                <li><a href="/why-us" className="footer-link">About Us</a></li>
                <li><a href="#" className="footer-link">Careers</a></li>
                <li><a href="#" className="footer-link">Press</a></li>
                <li><a href="#" className="footer-link">Investors</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* Newsletter Section */}
        <div className="footer-newsletter">
          <div className="newsletter-content">
            <h3 className="newsletter-title">Stay Updated</h3>
            <p className="newsletter-description">
              Get the latest updates on our products and services
            </p>
          </div>
          <div className="newsletter-form">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="newsletter-input"
            />
            <button className="newsletter-button">Subscribe</button>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="footer-copyright">
              © 2025 QuickCom. All rights reserved.
            </p>
            <div className="footer-legal">
              <a href="#" className="footer-legal-link">Privacy Policy</a>
              <a href="#" className="footer-legal-link">Terms of Service</a>
              <a href="#" className="footer-legal-link">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
