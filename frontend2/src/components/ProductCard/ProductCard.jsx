import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { FaStar, FaShoppingCart, FaEye } from 'react-icons/fa';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [selectedSize, setSelectedSize] = useState(product.size?.[0] || 'M');
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product._id, 1, selectedSize);
  };

  return (
    <div className="product-card fade-in">
      {product.isNew && <div className="new-badge">NEW</div>}
      {product.oldPrice && (
        <div className="discount-badge">
          -{Math.round((1 - product.discountedPrice / product.oldPrice) * 100)}%
        </div>
      )}

      <div className="product-image">
        <img src={product.image} alt={product.title} loading="lazy" />
        <div className="image-overlay">
          <Link to={`/product/${product._id}`} className="view-btn">
            <FaEye /> Quick View
          </Link>
          <button className="cart-btn" onClick={handleAddToCart}>
            <FaShoppingCart /> Add to Cart
          </button>
        </div>
      </div>

      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-title">{product.title}</h3>
        <div className="product-brand">{product.brand}</div>
        
        <div className="product-rating">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className={i < Math.floor(product.rating) ? 'filled' : ''} />
          ))}
          <span>({product.rating})</span>
        </div>

        <div className="size-selector">
          {product.size?.map((size) => (
            <button
              key={size}
              className={`size-btn ${selectedSize === size ? 'active' : ''}`}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>

        <div className="product-price">
          <span className="current-price">${product.discountedPrice}</span>
          {product.oldPrice && (
            <span className="old-price">${product.oldPrice}</span>
          )}
        </div>

        <button className="add-cart-btn" onClick={handleAddToCart}>
          <FaShoppingCart /> Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;