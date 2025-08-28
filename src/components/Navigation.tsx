import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { useCart } from '../contexts/CartContext';
import './Navigation.css';

const Navigation = () => {
  const { totalItems, toggleCart } = useCart();

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          QuickCom
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/products" className="nav-link">Products</Link>
          <Link to="/services" className="nav-link">Services</Link>
          <Link to="/faq" className="nav-link">FAQ</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <Link to="/why-us" className="nav-link">Why Us</Link>
        </div>
        <div className="nav-actions">
          <button className="cart-btn" onClick={toggleCart}>
            🛒
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </button>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
