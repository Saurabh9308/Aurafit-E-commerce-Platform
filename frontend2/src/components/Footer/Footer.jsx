import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-logo">Aurafit</h3>
          <p>Elevate your fitness journey with premium apparel that combines style, comfort, and performance.</p>
          <div className="social-icons">
            <a href="#" className="social-icon"><FaFacebook /></a>
            <a href="#" className="social-icon"><FaTwitter /></a>
            <a href="#" className="social-icon"><FaInstagram /></a>
            <a href="#" className="social-icon"><FaYoutube /></a>
          </div>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Shop</a></li>
            <li><a href="/cart">Cart</a></li>
            <li><a href="/profile">Account</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Categories</h4>
          <ul>
            <li><a href="/products?category=men">Men</a></li>
            <li><a href="/products?category=women">Women</a></li>
            <li><a href="/products?category=kids">Kids</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contact Us</h4>
          <ul>
            <li>support@aurafit.com</li>
            <li>+1 (555) 123-4567</li>
            <li>123 Fashion Street, NYC</li>
            <li>Open 24/7 Online</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} Aurafit. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
