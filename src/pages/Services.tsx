import { Crown, Truck, Headphones, Shield, RotateCcw, Zap, Gift, Star, Users, Sparkles, CreditCard, Package } from 'lucide-react';
import './Services.css';

const Services = () => {
  return (
    <div className="services-container">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="hero-content">
          <h1 className="hero-title">QuickCom Services</h1>
          <p className="hero-subtitle">Elevate Your Shopping Experience</p>
          <p className="hero-description">
            From premium memberships to personalized services, we offer everything you need 
            for an exceptional shopping journey.
          </p>
        </div>
      </section>

      {/* Premium Membership */}
      <section className="premium-section">
        <div className="section-header">
          <div className="premium-badge">
            <Crown />
            <span>QuickCom Premium</span>
          </div>
          <h2 className="section-title">Unlock Exclusive Benefits</h2>
          <p className="section-subtitle">
            Join our premium membership program and enjoy unparalleled shopping privileges
          </p>
        </div>

        <div className="premium-features">
          <div className="feature-item">
            <div className="feature-icon">
              <Truck />
            </div>
            <h3 className="feature-title">Free Express Delivery</h3>
            <p className="feature-description">
              Unlimited free same-day and next-day delivery on all orders
            </p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <Headphones />
            </div>
            <h3 className="feature-title">Priority Support</h3>
            <p className="feature-description">
              Dedicated customer service line with instant chat support
            </p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <Gift />
            </div>
            <h3 className="feature-title">Exclusive Deals</h3>
            <p className="feature-description">
              Access to member-only sales and early product launches
            </p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <RotateCcw />
            </div>
            <h3 className="feature-title">Extended Returns</h3>
            <p className="feature-description">
              60-day return window with free return shipping
            </p>
          </div>
        </div>

        <div className="premium-pricing">
          <div className="pricing-card">
            <h3 className="plan-name">Premium Monthly</h3>
            <div className="plan-price">
              <span className="currency">$</span>
              <span className="amount">9.99</span>
              <span className="period">/month</span>
            </div>
            <p className="plan-description">Perfect for regular shoppers</p>
            <a href="#" className="btn-primary">Start Free Trial</a>
          </div>

          <div className="pricing-card featured">
            <div className="popular-badge">Most Popular</div>
            <h3 className="plan-name">Premium Annual</h3>
            <div className="plan-price">
              <span className="currency">$</span>
              <span className="amount">99</span>
              <span className="period">/year</span>
            </div>
            <p className="plan-description">Save 17% with annual billing</p>
            <a href="#" className="btn-primary">Get Started</a>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="core-services-section">
        <div className="section-header">
          <h2 className="section-title">Our Core Services</h2>
          <p className="section-subtitle">
            Comprehensive solutions for all your shopping needs
          </p>
        </div>

        <div className="services-grid">
          <div className="service-item">
            <div className="service-icon">
              <Package />
            </div>
            <h3 className="service-title">Personal Shopping</h3>
            <p className="service-description">
              Get personalized product recommendations based on your preferences and shopping history.
            </p>
            <div className="service-features">
              <div className="feature">AI-powered recommendations</div>
              <div className="feature">Style consultation</div>
              <div className="feature">Curated collections</div>
            </div>
          </div>

          <div className="service-item">
            <div className="service-icon">
              <Shield />
            </div>
            <h3 className="service-title">Purchase Protection</h3>
            <p className="service-description">
              Comprehensive coverage for your purchases with our advanced protection program.
            </p>
            <div className="service-features">
              <div className="feature">Damage protection</div>
              <div className="feature">Theft coverage</div>
              <div className="feature">Price drop refunds</div>
            </div>
          </div>

          <div className="service-item">
            <div className="service-icon">
              <CreditCard />
            </div>
            <h3 className="service-title">Flexible Payments</h3>
            <p className="service-description">
              Multiple payment options including buy now, pay later and installment plans.
            </p>
            <div className="service-features">
              <div className="feature">0% interest financing</div>
              <div className="feature">Split payments</div>
              <div className="feature">Reward points</div>
            </div>
          </div>

          <div className="service-item">
            <div className="service-icon">
              <Users />
            </div>
            <h3 className="service-title">Group Buying</h3>
            <p className="service-description">
              Join group purchases to unlock bulk discounts on popular products.
            </p>
            <div className="service-features">
              <div className="feature">Bulk discounts</div>
              <div className="feature">Social shopping</div>
              <div className="feature">Group coordination</div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Services */}
      <section className="business-services-section">
        <div className="section-header">
          <h2 className="section-title">Business Solutions</h2>
          <p className="section-subtitle">
            Tailored services for businesses and enterprises
          </p>
        </div>

        <div className="business-grid">
          <div className="business-item">
            <div className="business-icon">
              <Sparkles />
            </div>
            <div className="business-content">
              <h3 className="business-title">B2B Marketplace</h3>
              <p className="business-description">
                Access wholesale pricing and bulk ordering for your business needs.
              </p>
              <div className="business-benefits">
                <span>Volume discounts</span>
                <span>Net payment terms</span>
                <span>Dedicated account manager</span>
              </div>
            </div>
          </div>

          <div className="business-item">
            <div className="business-icon">
              <Zap />
            </div>
            <div className="business-content">
              <h3 className="business-title">Corporate Solutions</h3>
              <p className="business-description">
                Streamlined procurement and expense management for enterprises.
              </p>
              <div className="business-benefits">
                <span>Automated ordering</span>
                <span>Expense tracking</span>
                <span>Custom catalogs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Stats */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-icon">
              <Star />
            </div>
            <div className="stat-number">4.9</div>
            <div className="stat-label">Average Rating</div>
          </div>

          <div className="stat-item">
            <div className="stat-icon">
              <Users />
            </div>
            <div className="stat-number">2M+</div>
            <div className="stat-label">Premium Members</div>
          </div>

          <div className="stat-item">
            <div className="stat-icon">
              <Package />
            </div>
            <div className="stat-number">50M+</div>
            <div className="stat-label">Orders Delivered</div>
          </div>

          <div className="stat-item">
            <div className="stat-icon">
              <Headphones />
            </div>
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support Available</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Get Started?</h2>
          <p className="cta-description">
            Experience the difference with QuickCom services. Join millions of satisfied customers today.
          </p>
          <div className="cta-buttons">
            <a href="/products" className="btn-primary large">Explore Products</a>
            <a href="/contact" className="btn-outline">Contact Sales</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
