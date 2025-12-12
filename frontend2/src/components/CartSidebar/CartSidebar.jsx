import { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { FaTimes, FaShoppingCart, FaTrash, FaPlus, FaMinus, FaLock } from 'react-icons/fa';
import './CartSidebar.css';

const CartSidebar = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, cartCount } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isRemoving, setIsRemoving] = useState({});

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handleRemoveItem = async (itemId) => {
    setIsRemoving(prev => ({ ...prev, [itemId]: true }));
    await removeFromCart(itemId);
    setIsRemoving(prev => ({ ...prev, [itemId]: false }));
  };

  const handleCheckout = () => {
    onClose();
    if (isAuthenticated) {
      navigate('/checkout');
    } else {
      navigate('/login');
    }
  };

  const handleContinueShopping = () => {
    onClose();
    navigate('/products');
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="cart-sidebar-overlay" onClick={onClose} />
      <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="cart-sidebar-header">
          <div className="cart-header-title">
            <FaShoppingCart />
            <h2>Your Cart ({cartCount})</h2>
          </div>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <div className="cart-sidebar-content">
          {cartCount === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">
                <FaShoppingCart size={48} />
              </div>
              <h3>Your cart is empty</h3>
              <p>Add some products to get started</p>
              <button className="shop-now-btn" onClick={handleContinueShopping}>
                Start Shopping
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items-list">
                {cart.items?.map((item) => (
                  <div key={item._id} className="cart-sidebar-item fade-in">
                    <div className="item-image">
                      <img src={item.image} alt={item.title} loading="lazy" />
                    </div>
                    <div className="item-details">
                      <h4 className="item-title">{item.title}</h4>
                      <div className="item-meta">
                        <span className="item-size">Size: {item.size}</span>
                        <span className="item-quantity">Qty: {item.quantity}</span>
                      </div>
                      <div className="item-price-row">
                        <span className="item-price">${item.price}</span>
                        <button
                          className="remove-item-btn"
                          onClick={() => handleRemoveItem(item._id)}
                          disabled={isRemoving[item._id]}
                        >
                          {isRemoving[item._id] ? 'Removing...' : <FaTrash />}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-summary">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span className="summary-value">${cart.totalPrice?.toFixed(2) || '0.00'}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span className="summary-value">
                    {cart.totalPrice > 50 ? 'FREE' : '$5.00'}
                  </span>
                </div>
                <div className="summary-row total">
                  <span>Total</span>
                  <span className="summary-value">
                    ${(cart.totalPrice + (cart.totalPrice > 50 ? 0 : 5)).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="cart-actions">
                <button className="checkout-btn" onClick={handleCheckout}>
                  <FaLock /> Proceed to Checkout
                </button>
                <button className="view-cart-btn" onClick={() => { onClose(); navigate('/cart'); }}>
                  View Full Cart
                </button>
                <button className="continue-shopping-btn" onClick={handleContinueShopping}>
                  Continue Shopping
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;