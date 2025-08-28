import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import Payment from './Payment';
import './Cart.css';

const Cart: React.FC = () => {
  const { items, totalItems, totalPrice, isOpen, removeItem, updateQuantity, closeCart, clearCart } = useCart();
  const [showPayment, setShowPayment] = useState(false);

  if (!isOpen) return null;

  if (showPayment) {
    return <Payment />;
  }

  return (
    <>
      <div className="cart-overlay" onClick={closeCart} />
      <div className="cart-drawer">
        <div className="cart-header">
          <h2>Shopping Cart ({totalItems})</h2>
          <button className="close-cart-btn" onClick={closeCart}>
            ✕
          </button>
        </div>

        <div className="cart-content">
          {items.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Add some products to get started!</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {items.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.title} className="cart-item-image" />
                    
                    <div className="cart-item-details">
                      <h4 className="cart-item-title">{item.title}</h4>
                      <p className="cart-item-category">{item.category}</p>
                      <p className="cart-item-price">${item.price.toFixed(2)}</p>
                    </div>

                    <div className="cart-item-controls">
                      <div className="quantity-controls">
                        <button
                          className="quantity-btn"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <span className="quantity-value">{item.quantity}</span>
                        <button
                          className="quantity-btn"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      
                      <button
                        className="remove-item-btn"
                        onClick={() => removeItem(item.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <div className="cart-summary">
                  <div className="total-row">
                    <span>Subtotal:</span>
                    <span className="total-price">${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="total-row">
                    <span>Shipping:</span>
                    <span className="shipping-price">FREE</span>
                  </div>
                  <div className="total-row final-total">
                    <span>Total:</span>
                    <span className="total-price">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <div className="cart-actions">
                  <button className="clear-cart-btn" onClick={clearCart}>
                    Clear Cart
                  </button>
                  <button className="checkout-btn" onClick={() => setShowPayment(true)}>
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;
