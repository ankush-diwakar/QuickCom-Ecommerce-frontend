import './WhyUs.css';

const WhyUs = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Why Choose QuickCom?</h1>
        <p className="page-subtitle">
          Discover what makes us the preferred choice for millions of shoppers worldwide
        </p>
      </div>
      
      <div className="content-section">
        <p>
          QuickCom isn't just another online marketplace. We're your trusted shopping partner, 
          committed to delivering exceptional experiences through innovation, quality, and 
          customer-first values. Here's what sets us apart:
        </p>
      </div>

      <div className="why-us-sections">
        
        {/* Trust & Security Section */}
        <section className="why-section">
          <h2 className="section-title">🛡️ Trust & Security</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <h3 className="feature-title">Bank-Level Security</h3>
              <p className="feature-description">
                Your personal and financial information is protected by 256-bit SSL encryption, 
                the same security standard used by major banks worldwide.
              </p>
            </div>
            
            <div className="feature-card">
              <h3 className="feature-title">Verified Sellers</h3>
              <p className="feature-description">
                Every seller on our platform goes through a rigorous verification process. 
                We only partner with trusted vendors who meet our high standards.
              </p>
            </div>
            
            <div className="feature-card">
              <h3 className="feature-title">Buyer Protection</h3>
              <p className="feature-description">
                Shop with confidence knowing you're covered by our comprehensive buyer 
                protection policy. Get your money back if something goes wrong.
              </p>
            </div>
          </div>
        </section>

        {/* Customer Experience Section */}
        <section className="why-section">
          <h2 className="section-title">⭐ Exceptional Customer Experience</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <h3 className="feature-title">Lightning-Fast Delivery</h3>
              <p className="feature-description">
                Same-day delivery in 25+ cities, next-day delivery nationwide. Track your 
                order in real-time from warehouse to your doorstep.
              </p>
            </div>
            
            <div className="feature-card">
              <h3 className="feature-title">24/7 Customer Support</h3>
              <p className="feature-description">
                Our expert support team is available round the clock via chat, phone, and email. 
                Get help whenever you need it, in your preferred language.
              </p>
            </div>
            
            <div className="feature-card">
              <h3 className="feature-title">Hassle-Free Returns</h3>
              <p className="feature-description">
                Changed your mind? No problem! Enjoy 30-day free returns with doorstep pickup. 
                No questions asked, instant refunds processed.
              </p>
            </div>
          </div>
        </section>

        {/* Value & Savings Section */}
        <section className="why-section">
          <h2 className="section-title">💰 Unbeatable Value</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <h3 className="feature-title">Best Price Guarantee</h3>
              <p className="feature-description">
                Found a lower price elsewhere? We'll match it and give you an additional 5% off. 
                That's our promise to always offer the best deals.
              </p>
            </div>
            
            <div className="feature-card">
              <h3 className="feature-title">Exclusive Member Benefits</h3>
              <p className="feature-description">
                Premium members enjoy early access to sales, exclusive discounts, free shipping, 
                and special member-only prices on thousands of products.
              </p>
            </div>
            
            <div className="feature-card">
              <h3 className="feature-title">Smart Deals & Offers</h3>
              <p className="feature-description">
                AI-powered recommendations bring you personalized deals based on your shopping 
                history and preferences. Save more on what you love.
              </p>
            </div>
          </div>
        </section>

        {/* Innovation Section */}
        <section className="why-section">
          <h2 className="section-title">🚀 Innovation & Technology</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <h3 className="feature-title">AR Try-Before-Buy</h3>
              <p className="feature-description">
                See how furniture looks in your space or try on clothes virtually using our 
                cutting-edge augmented reality technology.
              </p>
            </div>
            
            <div className="feature-card">
              <h3 className="feature-title">Smart Search</h3>
              <p className="feature-description">
                Find exactly what you're looking for with our AI-powered search. Upload images, 
                use voice search, or describe what you need in natural language.
              </p>
            </div>
            
            <div className="feature-card">
              <h3 className="feature-title">Predictive Delivery</h3>
              <p className="feature-description">
                Our advanced logistics network predicts demand and pre-positions inventory 
                near you for ultra-fast delivery times.
              </p>
            </div>
          </div>
        </section>

        {/* Quality & Authenticity Section */}
        <section className="why-section">
          <h2 className="section-title">✨ Quality & Authenticity</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <h3 className="feature-title">100% Authentic Products</h3>
              <p className="feature-description">
                Every product is sourced directly from authorized dealers and manufacturers. 
                We guarantee authenticity or your money back.
              </p>
            </div>
            
            <div className="feature-card">
              <h3 className="feature-title">Quality Control</h3>
              <p className="feature-description">
                Rigorous quality checks at multiple stages ensure you receive products in 
                perfect condition. Our quality team inspects every shipment.
              </p>
            </div>
            
            <div className="feature-card">
              <h3 className="feature-title">Expert Curation</h3>
              <p className="feature-description">
                Our product experts carefully curate our catalog, selecting only the best 
                products that meet our high standards for quality and value.
              </p>
            </div>
          </div>
        </section>

        {/* Sustainability Section */}
        <section className="why-section">
          <h2 className="section-title">🌱 Sustainability & Social Impact</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <h3 className="feature-title">Eco-Friendly Packaging</h3>
              <p className="feature-description">
                100% recyclable packaging made from sustainable materials. We're committed 
                to reducing our environmental footprint with every delivery.
              </p>
            </div>
            
            <div className="feature-card">
              <h3 className="feature-title">Carbon-Neutral Delivery</h3>
              <p className="feature-description">
                All our deliveries are carbon-neutral. We offset emissions through verified 
                environmental projects and invest in green logistics solutions.
              </p>
            </div>
            
            <div className="feature-card">
              <h3 className="feature-title">Supporting Local</h3>
              <p className="feature-description">
                We actively support local businesses and artisans, helping small sellers 
                reach global markets while preserving traditional crafts and skills.
              </p>
            </div>
          </div>
        </section>

      </div>

      {/* Stats Section */}
      <section className="stats-section">
        <h2 className="section-title">Our Numbers Speak for Themselves</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">5M+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">10M+</div>
            <div className="stat-label">Products Delivered</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">99.5%</div>
            <div className="stat-label">Customer Satisfaction</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">4.8★</div>
            <div className="stat-label">Average Rating</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">50K+</div>
            <div className="stat-label">Trusted Brands</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Customer Support</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Experience the QuickCom Difference</h2>
        <p>Join millions of satisfied customers who trust QuickCom for their shopping needs.</p>
        <div className="cta-buttons">
          <a href="/products" className="btn-primary">Start Shopping</a>
          <a href="/contact" className="btn-outline">Have Questions?</a>
        </div>
      </section>

    </div>
  );
};

export default WhyUs;
