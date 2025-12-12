import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { FaTrash, FaPlus, FaMinus, FaShoppingBag, FaLock } from 'react-icons/fa';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, clearCart, cartCount } = useCart();
  const { isAuthenticated } = useAuth();
  const [updating, setUpdating] = useState(false);

  const handleRemove = async (itemId) => {
    setUpdating(true);
    await removeFromCart(itemId);
    setUpdating(false);
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      setUpdating(true);
      await clearCart();
      setUpdating(false);
    }
  };

  if (cartCount === 0) {
    return (
      <div className="empty-cart">
        <FaShoppingBag size={80} />
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added any items to your cart yet.</p>
        <Link to="/products" className="btn btn-primary">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Shopping Cart ({cartCount} items)</h1>
        <button 
          onClick={handleClearCart} 
          className="clear-cart-btn"
          disabled={updating}
        >
          <FaTrash /> Clear Cart
        </button>
      </div>

      <div className="cart-container">
        <div className="cart-items">
          {cart.items.map((item) => (
            <div key={item._id} className="cart-item fade-in">
              <div className="item-image">
                <img src={item.image} alt={item.title} />
              </div>
              
              <div className="item-details">
                <h3>{item.title}</h3>
                <p className="item-brand">Size: {item.size}</p>
                <p className="item-price">${item.price} each</p>
                
                <div className="item-quantity">
                  <button className="qty-btn" disabled>
                    <FaMinus />
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button className="qty-btn" disabled>
                    <FaPlus />
                  </button>
                </div>
              </div>

              <div className="item-total">
                <div className="total-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button
                  onClick={() => handleRemove(item._id)}
                  className="remove-btn"
                  disabled={updating}
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="summary-card">
            <h3>Order Summary</h3>
            
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${cart.totalPrice?.toFixed(2) || '0.00'}</span>
            </div>
            
            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            
            <div className="summary-row">
              <span>Tax</span>
              <span>${(cart.totalPrice * 0.1).toFixed(2)}</span>
            </div>
            
            <div className="summary-row total">
              <span>Total</span>
              <span>${(cart.totalPrice * 1.1).toFixed(2)}</span>
            </div>

            {isAuthenticated ? (
              <Link to="/checkout" className="checkout-btn">
                <FaLock /> Proceed to Checkout
              </Link>
            ) : (
              <div className="auth-prompt">
                <p>Please login to checkout</p>
                <div className="auth-buttons">
                  <Link to="/login" className="btn btn-primary">
                    Login
                  </Link>
                  <Link to="/signup" className="btn btn-secondary">
                    Sign Up
                  </Link>
                </div>
              </div>
            )}

            <Link to="/products" className="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;