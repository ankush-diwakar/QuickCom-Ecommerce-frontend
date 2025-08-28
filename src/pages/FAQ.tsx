import { useState } from 'react';
import { Search, ChevronDown, ChevronUp, ShoppingCart, Truck, RotateCcw, User, Package, HelpCircle, Phone, MessageCircle, Mail } from 'lucide-react';
import './FAQ.css';

const FAQ = () => {
  const [openItem, setOpenItem] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleItem = (index: number) => {
    setOpenItem(openItem === index ? null : index);
  };

  const faqData = [
    {
      category: "Shopping & Orders",
      icon: <ShoppingCart />,
      questions: [
        {
          question: "How do I place an order?",
          answer: "Simply browse our products, add items to your cart, and proceed to checkout. You can shop as a guest or create an account for faster future purchases. Our checkout process is secure and takes just a few minutes."
        },
        {
          question: "Can I modify or cancel my order?",
          answer: "You can modify or cancel your order within 1 hour of placing it, provided it hasn't been shipped. Go to 'My Orders' in your account or contact our customer service team for assistance."
        },
        {
          question: "What payment methods do you accept?",
          answer: "We accept all major credit cards (Visa, MasterCard, American Express), debit cards, PayPal, Apple Pay, Google Pay, and digital wallets. We also offer buy now, pay later options and EMI plans for eligible purchases."
        },
        {
          question: "Is my payment information secure?",
          answer: "Absolutely! We use 256-bit SSL encryption and are PCI DSS compliant. Your payment information is never stored on our servers and is processed through secure, industry-standard payment gateways."
        }
      ]
    },
    {
      category: "Shipping & Delivery",
      icon: <Truck />,
      questions: [
        {
          question: "What are your shipping options?",
          answer: "We offer standard shipping (3-5 business days), express shipping (1-2 business days), and same-day delivery in select cities. Premium members enjoy free shipping on all orders."
        },
        {
          question: "How can I track my order?",
          answer: "Once your order ships, you'll receive a tracking number via email and SMS. You can track your package in real-time through our website, mobile app, or directly on the carrier's website."
        },
        {
          question: "Do you deliver internationally?",
          answer: "Currently, we deliver to all 50 US states and are expanding internationally. International shipping rates and delivery times vary by destination. Check our shipping calculator for specific details."
        },
        {
          question: "What if I'm not home during delivery?",
          answer: "Our delivery partners will attempt delivery up to 3 times. You can reschedule delivery, choose a delivery time slot, or have your package delivered to a nearby pickup location through our app."
        }
      ]
    },
    {
      category: "Returns & Exchanges",
      icon: <RotateCcw />,
      questions: [
        {
          question: "What's your return policy?",
          answer: "We offer a 30-day hassle-free return policy on most items. Products must be unused, in original packaging, and accompanied by proof of purchase. Some categories like electronics have specific return conditions."
        },
        {
          question: "How do I return an item?",
          answer: "Log into your account, go to 'My Orders', select the item you want to return, and follow the prompts. We'll arrange free pickup or provide a prepaid shipping label. Refunds are processed within 3-5 business days."
        },
        {
          question: "Can I exchange an item instead of returning it?",
          answer: "Yes! You can exchange items for a different size, color, or similar product. The exchange process is similar to returns, and we'll arrange pickup of the original item when delivering the replacement."
        },
        {
          question: "What about damaged or defective items?",
          answer: "If you receive a damaged or defective item, contact us immediately. We'll arrange immediate pickup and send a replacement at no extra cost. For electronics, we also offer extended warranty options."
        }
      ]
    },
    {
      category: "Account & Membership",
      icon: <User />,
      questions: [
        {
          question: "Do I need an account to shop?",
          answer: "No, you can shop as a guest. However, creating an account allows you to track orders, save favorites, get personalized recommendations, and access exclusive member benefits and faster checkout."
        },
        {
          question: "What is QuickCom Premium?",
          answer: "QuickCom Premium is our membership program offering unlimited free shipping, same-day delivery in select cities, exclusive deals, early access to sales, and priority customer support for $9.99/month."
        },
        {
          question: "How do I update my account information?",
          answer: "Log into your account and go to 'Account Settings' to update your personal information, addresses, payment methods, and communication preferences. Changes are saved automatically."
        },
        {
          question: "Can I have multiple shipping addresses?",
          answer: "Yes! You can save multiple shipping addresses in your account and choose the appropriate one during checkout. This is perfect for sending gifts or having items delivered to work or family."
        }
      ]
    },
    {
      category: "Products & Quality",
      icon: <Package />,
      questions: [
        {
          question: "Are all products authentic?",
          answer: "Yes, we guarantee 100% authentic products. We source directly from authorized dealers and manufacturers. Every seller on our platform is verified, and we have strict quality control measures in place."
        },
        {
          question: "How do you ensure product quality?",
          answer: "Our quality team inspects products at multiple stages. We partner only with trusted suppliers, conduct regular quality audits, and have a comprehensive review system where customers can share their experiences."
        },
        {
          question: "What if I receive a counterfeit product?",
          answer: "If you suspect you've received a counterfeit item, contact us immediately. We take this very seriously and will investigate, provide a full refund, and take action against the seller if necessary."
        },
        {
          question: "Can I see product reviews and ratings?",
          answer: "Absolutely! Every product page includes detailed customer reviews and ratings. We only display verified purchase reviews to ensure authenticity and help you make informed decisions."
        }
      ]
    },
    {
      category: "Customer Support",
      icon: <HelpCircle />,
      questions: [
        {
          question: "How can I contact customer support?",
          answer: "Our customer support team is available 24/7 via live chat on our website/app, phone at 1-800-QUICKCOM, or email at support@quickcom.com. Premium members get priority support with shorter wait times."
        },
        {
          question: "What languages does your support team speak?",
          answer: "Our support team provides assistance in English, Spanish, French, and Mandarin. We're expanding to more languages based on customer demand and can also provide translation services when needed."
        },
        {
          question: "How quickly do you respond to inquiries?",
          answer: "Live chat responses are typically within 2-3 minutes, phone support has minimal wait times, and email inquiries are answered within 4-6 hours. Premium members receive priority support with even faster response times."
        },
        {
          question: "Do you have video support for technical issues?",
          answer: "Yes! For complex technical issues with electronics or setup questions, we offer video support through our app. Our technical experts can guide you through troubleshooting or product setup in real-time."
        }
      ]
    }
  ];

  // Filter FAQ items based on search term
  const filteredFaqData = faqData.map(category => ({
    ...category,
    questions: category.questions.filter(
      item =>
        item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="faq-container">
      {/* Hero Section */}
      <section className="faq-hero">
        <div className="hero-content">
          <h1 className="hero-title">Frequently Asked Questions</h1>
          <p className="hero-subtitle">Find answers to common questions about QuickCom</p>
          <p className="hero-description">
            Get instant answers to your questions or reach out to our support team for personalized assistance.
          </p>
        </div>
      </section>

      {/* Search Section */}
      <section className="search-section">
        <div className="search-container">
          <div className="search-box">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search for answers..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <p className="search-help">
            Try searching for "shipping", "returns", "payment", or "account"
          </p>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="faq-content">
        {filteredFaqData.length > 0 ? (
          <div className="faq-categories">
            {filteredFaqData.map((category, categoryIndex) => (
              <div key={categoryIndex} className="faq-category">
                <div className="category-header">
                  <div className="category-icon">
                    {category.icon}
                  </div>
                  <h2 className="category-title">{category.category}</h2>
                </div>
                
                <div className="faq-items">
                  {category.questions.map((item, questionIndex) => {
                    const itemIndex = categoryIndex * 100 + questionIndex;
                    return (
                      <div key={itemIndex} className="faq-item">
                        <button
                          className={`faq-question ${openItem === itemIndex ? 'active' : ''}`}
                          onClick={() => toggleItem(itemIndex)}
                        >
                          <span className="question-text">{item.question}</span>
                          <span className="faq-toggle">
                            {openItem === itemIndex ? <ChevronUp /> : <ChevronDown />}
                          </span>
                        </button>
                        <div className={`faq-answer ${openItem === itemIndex ? 'open' : ''}`}>
                          <p>{item.answer}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-results">
            <HelpCircle className="no-results-icon" />
            <h3>No results found</h3>
            <p>Try adjusting your search terms or browse our categories above.</p>
          </div>
        )}
      </section>

      {/* Contact Section */}
      <section className="faq-contact">
        <div className="contact-content">
          <h2 className="contact-title">Still need help?</h2>
          <p className="contact-description">
            Can't find what you're looking for? Our customer support team is here to help!
          </p>
          
          <div className="contact-options">
            <a href="/contact" className="contact-option">
              <div className="option-icon">
                <Mail />
              </div>
              <div className="option-content">
                <h3>Contact Support</h3>
                <p>Get help via email</p>
              </div>
            </a>
            
            <a href="tel:1-800-QUICKCOM" className="contact-option">
              <div className="option-icon">
                <Phone />
              </div>
              <div className="option-content">
                <h3>Call Us</h3>
                <p>1-800-QUICKCOM</p>
              </div>
            </a>
            
            <button className="contact-option">
              <div className="option-icon">
                <MessageCircle />
              </div>
              <div className="option-content">
                <h3>Live Chat</h3>
                <p>Chat with our team</p>
              </div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
