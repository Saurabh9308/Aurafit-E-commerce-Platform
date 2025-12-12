import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import CartSidebar from '../CartSidebar/CartSidebar';
import { FaShoppingCart, FaUser, FaBars, FaTimes, FaHome, FaTshirt, FaUserCircle } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-logo" onClick={() => setIsMenuOpen(false)}>
            <span className="logo-text">Aurafit</span>
          </Link>

          <div className="nav-menu-container">
            <button className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>

            <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
              <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                <FaHome /> Home
              </Link>
              <Link to="/products" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                <FaTshirt /> Shop
              </Link>
              <Link to="/products?category=men" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Men
              </Link>
              <Link to="/products?category=women" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Women
              </Link>
              <Link to="/products?category=kids" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Kids
              </Link>
              
              <div className="nav-icons">
                <button className="nav-icon cart-icon" onClick={() => setIsCartOpen(true)}>
                  <FaShoppingCart />
                  {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                </button>
                
                {isAuthenticated ? (
                  <div className="user-dropdown">
                    <button className="nav-icon">
                      <FaUserCircle />
                    </button>
                    <div className="dropdown-content">
                      <div className="user-info">
                        <FaUserCircle size={32} />
                        <div>
                          <strong>{user?.firstName} {user?.lastName}</strong>
                          <small>{user?.email}</small>
                        </div>
                      </div>
                      <Link to="/profile" onClick={() => setIsMenuOpen(false)}>Profile</Link>
                      <Link to="/orders" onClick={() => setIsMenuOpen(false)}>Orders</Link>
                      <button onClick={handleLogout}>Logout</button>
                    </div>
                  </div>
                ) : (
                  <Link to="/login" className="nav-icon" onClick={() => setIsMenuOpen(false)}>
                    <FaUser />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Navbar;
