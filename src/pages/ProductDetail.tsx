import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useCart } from '../contexts/CartContext';
import { useState } from 'react';
import './ProductDetail.css';

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

// API function to fetch a single product
const fetchProduct = async (id: string): Promise<Product> => {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  return response.json();
};

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading, isError, error } = useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProduct(id!),
    enabled: !!id, // Only run query if id exists
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star-full">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="star-half">★</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star-empty">☆</span>);
    }

    return stars;
  };

  if (isLoading) {
    return (
      <div className="product-detail-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="product-detail-container">
        <div className="error-container">
          <h2 className="error-title">Product Not Found</h2>
          <p className="error-message">
            {error instanceof Error ? error.message : 'This product could not be loaded'}
          </p>
          <button 
            onClick={() => navigate('/products')} 
            className="back-to-products-button"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <div className="breadcrumb">
        <button onClick={() => navigate('/products')} className="breadcrumb-link">
          ← Back to Products
        </button>
      </div>

      <div className="product-detail-content">
        <div className="product-image-section">
          <div className="product-main-image">
            <img 
              src={product.image} 
              alt={product.title}
              className="detail-product-image"
            />
          </div>
        </div>

        <div className="product-info-section">
          <div className="product-category-tag">
            {product.category}
          </div>
          
          <h1 className="product-detail-title">
            {product.title}
          </h1>

          <div className="product-rating-section">
            <div className="rating-stars">
              {renderStars(product.rating.rate)}
            </div>
            <span className="rating-details">
              {product.rating.rate} out of 5 ({product.rating.count} reviews)
            </span>
          </div>

          <div className="product-price-section">
            <span className="current-price">
              {formatPrice(product.price)}
            </span>
            <span className="price-note">
              Free shipping on orders over $50
            </span>
          </div>

          <div className="product-description-section">
            <h3>Product Description</h3>
            <p className="product-full-description">
              {product.description}
            </p>
          </div>

          <div className="product-features">
            <h3>Key Features</h3>
            <ul className="features-list">
              <li>✓ Authentic and high-quality materials</li>
              <li>✓ Fast and secure shipping</li>
              <li>✓ 30-day return guarantee</li>
              <li>✓ Customer support included</li>
            </ul>
          </div>

          <div className="product-actions">
            <div className="quantity-selector">
              <label htmlFor="quantity">Quantity:</label>
              <select 
                id="quantity" 
                className="quantity-select"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>
            </div>
            
            <div className="action-buttons">
              <button 
                className="add-to-cart-btn"
                onClick={() => {
                  for (let i = 0; i < quantity; i++) {
                    addItem({
                      id: product!.id,
                      title: product!.title,
                      price: product!.price,
                      image: product!.image,
                      category: product!.category
                    });
                  }
                }}
              >
                Add to Cart
              </button>
              <button className="buy-now-btn">
                Buy Now
              </button>
            </div>
          </div>

          <div className="delivery-info">
            <div className="delivery-item">
              <span className="delivery-icon">🚚</span>
              <div>
                <strong>Fast Delivery</strong>
                <p>Get it by tomorrow if you order before 2 PM</p>
              </div>
            </div>
            <div className="delivery-item">
              <span className="delivery-icon">🔄</span>
              <div>
                <strong>Easy Returns</strong>
                <p>30-day return policy for all products</p>
              </div>
            </div>
            <div className="delivery-item">
              <span className="delivery-icon">🛡️</span>
              <div>
                <strong>Secure Payment</strong>
                <p>Your payment information is safe with us</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
