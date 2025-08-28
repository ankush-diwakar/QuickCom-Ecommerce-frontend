import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import './Payment.css';

interface PaymentFormData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  zipCode: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardName: string;
}

const Payment: React.FC = () => {
  const { items, totalPrice, clearCart, closeCart } = useCart();
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  
  const [formData, setFormData] = useState<PaymentFormData>({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setFormData(prev => ({
      ...prev,
      cardNumber: formatted
    }));
  };

  const handleProcessPayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsProcessing(false);
    setIsCompleted(true);
    clearCart();
    
    // Auto close after 3 seconds
    setTimeout(() => {
      setIsCompleted(false);
      setCurrentStep(1);
      closeCart();
    }, 3000);
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (isCompleted) {
    return (
      <div className="payment-modal">
        <div className="payment-container">
          <div className="payment-success">
            <div className="success-icon">✅</div>
            <h2>Payment Successful!</h2>
            <p>Thank you for your purchase. Your order will be processed shortly.</p>
            <div className="order-summary">
              <p>Order Total: <strong>${totalPrice.toFixed(2)}</strong></p>
              <p>Order ID: <strong>QC{Date.now()}</strong></p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isProcessing) {
    return (
      <div className="payment-modal">
        <div className="payment-container">
          <div className="payment-processing">
            <div className="processing-spinner"></div>
            <h2>Processing Payment...</h2>
            <p>Please do not close this window</p>
            <div className="processing-steps">
              <div className="step active">Verifying card details</div>
              <div className="step active">Processing payment</div>
              <div className="step">Confirming order</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-modal">
      <div className="payment-container">
        <div className="payment-header">
          <h2>Secure Checkout</h2>
          <button className="close-payment" onClick={closeCart}>✕</button>
        </div>

        <div className="payment-progress">
          <div className={`progress-step ${currentStep >= 1 ? 'active' : ''}`}>
            <span>1</span> Cart
          </div>
          <div className={`progress-step ${currentStep >= 2 ? 'active' : ''}`}>
            <span>2</span> Shipping
          </div>
          <div className={`progress-step ${currentStep >= 3 ? 'active' : ''}`}>
            <span>3</span> Payment
          </div>
        </div>

        <div className="payment-content">
          {currentStep === 1 && (
            <div className="step-content">
              <h3>Order Summary</h3>
              <div className="order-items">
                {items.map(item => (
                  <div key={item.id} className="order-item">
                    <img src={item.image} alt={item.title} />
                    <div className="item-details">
                      <h4>{item.title}</h4>
                      <p>Qty: {item.quantity}</p>
                    </div>
                    <div className="item-price">${(item.price * item.quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>
              <div className="order-total">
                <div className="total-row">
                  <span>Subtotal:</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="total-row">
                  <span>Shipping:</span>
                  <span>FREE</span>
                </div>
                <div className="total-row final">
                  <span>Total:</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="step-content">
              <h3>Shipping Information</h3>
              <div className="form-grid">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input full-width"
                />
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="form-input"
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="form-input"
                />
                <input
                  type="text"
                  name="address"
                  placeholder="Address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="form-input full-width"
                />
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="form-input"
                />
                <input
                  type="text"
                  name="zipCode"
                  placeholder="ZIP Code"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="step-content">
              <h3>Payment Details</h3>
              <div className="form-grid">
                <input
                  type="text"
                  name="cardNumber"
                  placeholder="Card Number"
                  value={formData.cardNumber}
                  onChange={handleCardNumberChange}
                  className="form-input full-width"
                  maxLength={19}
                />
                <input
                  type="text"
                  name="expiryDate"
                  placeholder="MM/YY"
                  value={formData.expiryDate}
                  onChange={handleInputChange}
                  className="form-input"
                  maxLength={5}
                />
                <input
                  type="text"
                  name="cvv"
                  placeholder="CVV"
                  value={formData.cvv}
                  onChange={handleInputChange}
                  className="form-input"
                  maxLength={3}
                />
                <input
                  type="text"
                  name="cardName"
                  placeholder="Name on Card"
                  value={formData.cardName}
                  onChange={handleInputChange}
                  className="form-input full-width"
                />
              </div>
              <div className="payment-security">
                <div className="security-badges">
                  <span className="badge">🔒 SSL Encrypted</span>
                  <span className="badge">💳 All Cards Accepted</span>
                  <span className="badge">🛡️ Secure Payment</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="payment-actions">
          {currentStep > 1 && (
            <button className="btn-secondary" onClick={prevStep}>
              Back
            </button>
          )}
          
          {currentStep < 3 ? (
            <button className="btn-primary" onClick={nextStep}>
              Continue
            </button>
          ) : (
            <button className="btn-primary pay-now" onClick={handleProcessPayment}>
              Pay ${totalPrice.toFixed(2)}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Payment;
