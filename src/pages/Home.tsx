import './Home.css';

import { ShoppingBag, Smartphone, House, Shirt, Zap, Truck, Shield, Gift, Headphones, RotateCcw, Star, Monitor, User, Sparkles } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">Welcome to QuickCom</h1>
            <p className="hero-subtitle">
              Your Ultimate Shopping Destination
            </p>
            <p className="hero-subtitle-secondary">
              Fast, Reliable, and Always Amazing
            </p>
            <p className="hero-description">
              Discover millions of products at unbeatable prices. From electronics to fashion, 
              home essentials to the latest gadgets - everything you need is just a click away.
            </p>
            
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">10M+</span>
                <span className="stat-label">Products</span>
              </div>
              <div className="stat">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Brands</span>
              </div>
              <div className="stat">
                <span className="stat-number">5M+</span>
                <span className="stat-label">Happy Customers</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>
            
            <div className="hero-buttons">
              <a href="/products" className="btn-primary">Shop Now</a>
              <a href="/why-us" className="btn-secondary">Why Choose Us</a>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="floating-icons">
              <ShoppingBag className="floating-icon" />
              <Smartphone className="floating-icon" />
              <House className="floating-icon" />
              <Shirt className="floating-icon" />
              <Zap className="floating-icon" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">Why Shop with QuickCom</h2>
          <p className="section-subtitle">Experience the future of online shopping</p>
        </div>
        
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">
              <Truck />
            </div>
            <h3 className="feature-title">Lightning Fast Delivery</h3>
            <p className="feature-description">
              Same-day delivery in major cities. Express shipping nationwide with real-time tracking.
            </p>
          </div>
          
          <div className="feature-item">
            <div className="feature-icon">
              <Shield />
            </div>
            <h3 className="feature-title">100% Secure Shopping</h3>
            <p className="feature-description">
              Bank-level encryption and secure payment gateways. Your data is always protected.
            </p>
          </div>
          
          <div className="feature-item">
            <div className="feature-icon">
              <Gift />
            </div>
            <h3 className="feature-title">Best Price Guarantee</h3>
            <p className="feature-description">
              Found a lower price? We'll match it! Plus enjoy exclusive deals and member discounts.
            </p>
          </div>
          
          <div className="feature-item">
            <div className="feature-icon">
              <Headphones />
            </div>
            <h3 className="feature-title">24/7 Customer Support</h3>
            <p className="feature-description">
              Expert support team available round the clock via chat, phone, and email.
            </p>
          </div>
          
          <div className="feature-item">
            <div className="feature-icon">
              <RotateCcw />
            </div>
            <h3 className="feature-title">Easy Returns</h3>
            <p className="feature-description">
              30-day hassle-free returns. Don't love it? Return it with just one click.
            </p>
          </div>
          
          <div className="feature-item">
            <div className="feature-icon">
              <Star />
            </div>
            <h3 className="feature-title">Premium Quality</h3>
            <p className="feature-description">
              Every product is verified for quality. We partner only with trusted sellers and brands.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="section-header">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Explore our vast collection across all categories</p>
        </div>
        
        <div className="categories-grid">
          <div className="category-item">
            <div className="category-icon">
              <Monitor />
            </div>
            <div className="category-content">
              <h3 className="category-title">Electronics</h3>
              <p className="category-description">Latest gadgets, smartphones, laptops & more</p>
              <span className="category-count">250K+ Products</span>
            </div>
          </div>
          
          <div className="category-item">
            <div className="category-icon">
              <Shirt />
            </div>
            <div className="category-content">
              <h3 className="category-title">Fashion</h3>
              <p className="category-description">Trendy clothing, shoes, accessories for all</p>
              <span className="category-count">500K+ Products</span>
            </div>
          </div>
          
          <div className="category-item">
            <div className="category-icon">
              <House />
            </div>
            <div className="category-content">
              <h3 className="category-title">Home & Living</h3>
              <p className="category-description">Furniture, decor, kitchen essentials</p>
              <span className="category-count">180K+ Products</span>
            </div>
          </div>
          
          <div className="category-item">
            <div className="category-icon">
              <Sparkles />
            </div>
            <div className="category-content">
              <h3 className="category-title">Beauty & Care</h3>
              <p className="category-description">Skincare, makeup, personal care products</p>
              <span className="category-count">120K+ Products</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="section-header">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">Join millions of satisfied shoppers</p>
        </div>
        
        <div className="testimonials-grid">
          <div className="testimonial-item">
            <div className="testimonial-stars">
              <Star className="star-filled" />
              <Star className="star-filled" />
              <Star className="star-filled" />
              <Star className="star-filled" />
              <Star className="star-filled" />
            </div>
            <p className="testimonial-text">
              "QuickCom has completely transformed my shopping experience. Fast delivery, great prices, and excellent customer service!"
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">
                <User />
              </div>
              <div className="author-info">
                <strong className="author-name">Sarah Johnson</strong>
                <span className="author-title">Verified Buyer</span>
              </div>
            </div>
          </div>
          
          <div className="testimonial-item">
            <div className="testimonial-stars">
              <Star className="star-filled" />
              <Star className="star-filled" />
              <Star className="star-filled" />
              <Star className="star-filled" />
              <Star className="star-filled" />
            </div>
            <p className="testimonial-text">
              "I love how easy it is to find exactly what I need. The product quality is always top-notch, and returns are hassle-free."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">
                <User />
              </div>
              <div className="author-info">
                <strong className="author-name">Michael Chen</strong>
                <span className="author-title">Premium Member</span>
              </div>
            </div>
          </div>
          
          <div className="testimonial-item">
            <div className="testimonial-stars">
              <Star className="star-filled" />
              <Star className="star-filled" />
              <Star className="star-filled" />
              <Star className="star-filled" />
              <Star className="star-filled" />
            </div>
            <p className="testimonial-text">
              "Best online shopping platform! Same-day delivery actually works, and their customer support team is incredibly helpful."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">
                <User />
              </div>
              <div className="author-info">
                <strong className="author-name">Emily Rodriguez</strong>
                <span className="author-title">Regular Customer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Start Shopping?</h2>
            <p className="cta-description">
              Join millions of satisfied customers and discover why QuickCom is the preferred choice for online shopping.
            </p>
            <div className="cta-buttons">
              <a href="/products" className="btn-primary large">Explore Products</a>
              <a href="/contact" className="btn-outline">Contact Us</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
