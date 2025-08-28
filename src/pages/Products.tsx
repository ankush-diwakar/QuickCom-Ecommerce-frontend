import { useProducts, type Product } from '../hooks/useProducts';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './Products.css';

const Products = () => {
  const navigate = useNavigate();
  const { addItem } = useCart();
  // Using TanStack Query hook - all state management is handled automatically!
  const { data: products, isLoading, isError, error } = useProducts();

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

  // Loading state - TanStack Query provides isLoading
  if (isLoading) {
    return (
      <div className="products-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading amazing products...</p>
        </div>
      </div>
    );
  }

  // Error state - TanStack Query provides isError and error
  if (isError) {
    return (
      <div className="products-container">
        <div className="error-container">
          <h2 className="error-title">Oops! Something went wrong</h2>
          <p className="error-message">
            {error instanceof Error ? error.message : 'Failed to load products'}
          </p>
          <button 
            onClick={() => window.location.reload()} 
            className="retry-button"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Success state - data is automatically available when the query succeeds
  return (
    <div className="products-container">
      <div className="page-header">
        <h1 className="page-title">Our Products</h1>
        <p className="page-subtitle">
          Discover our curated collection of premium products across various categories.
        </p>
      </div>

      <div className="products-stats">
        <p className="products-count">
          Showing {products?.length || 0} products
        </p>
      </div>

      <div className="products-grid">
        {products?.map((product: Product) => (
          <div 
            key={product.id} 
            className="product-card"
            onClick={() => navigate(`/products/${product.id}`)}
          >
            <div className="product-image-container">
              <img 
                src={product.image} 
                alt={product.title}
                className="product-image"
                loading="lazy"
              />
              <div className="product-category-badge">
                {product.category}
              </div>
            </div>
            
            <div className="product-info">
              <h3 className="product-title">{product.title}</h3>
              
              <p className="product-description">
                {product.description.length > 120 
                  ? `${product.description.substring(0, 120)}...` 
                  : product.description
                }
              </p>
              
              <div className="product-rating">
                <div className="stars">
                  {renderStars(product.rating.rate)}
                </div>
                <span className="rating-text">
                  {product.rating.rate} ({product.rating.count} reviews)
                </span>
              </div>
              
              <div className="product-footer">
                <div className="product-price">
                  {formatPrice(product.price)}
                </div>
                <button 
                  className="add-to-cart-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    addItem({
                      id: product.id,
                      title: product.title,
                      price: product.price,
                      image: product.image,
                      category: product.category
                    });
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
