import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { productAPI } from '../../services/api';
import { Loader, ProductLoader } from '../../components/Loader/Loader';
import { FaStar, FaShoppingCart, FaHeart, FaTruck, FaShieldAlt, FaExchangeAlt, FaArrowLeft, FaShareAlt } from 'react-icons/fa';
import toast from 'react-hot-toast';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isWishlist, setIsWishlist] = useState(false);

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        const response = await productAPI.getById(id);
        setProduct(response.data.product);
        if (response.data.product.size && response.data.product.size.length > 0) {
          setSelectedSize(response.data.product.size[0]);
        }
      } catch {
        toast.error('Failed to load product');
        navigate('/products');
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [id, navigate]);

  const handleAddToCart = async () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }

    try {
      await addToCart(id, quantity, selectedSize);
      toast.success('Added to cart!');
    } catch {
      toast.error('Failed to add to cart');
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.title,
        text: `Check out ${product.title} on Aurafit`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="product-details-loading">
        <ProductLoader count={1} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product not found</h2>
        <button onClick={() => navigate('/products')} className="btn btn-primary">
          <FaArrowLeft /> Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <button onClick={() => navigate(-1)} className="back-btn">
        <FaArrowLeft /> Back
      </button>

      <div className="product-details-container">
        <div className="product-images">
          <div className="main-image">
            <img src={product.image} alt={product.title} />
          </div>
          <div className="product-tags">
            {product.isNew && <span className="tag new">NEW</span>}
            {product.discountedPrice < product.oldPrice && (
              <span className="tag discount">
                -{Math.round((1 - product.discountedPrice / product.oldPrice) * 100)}% OFF
              </span>
            )}
          </div>
        </div>

        <div className="product-info">
          <div className="product-header">
            <div className="category-badge">{product.category}</div>
            <h1 className="product-title">{product.title}</h1>
            <div className="product-meta">
              <span className="brand">{product.brand}</span>
              <span className="separator">•</span>
              <div className="rating">
                <FaStar className="star filled" />
                <span className="rating-value">{product.rating}</span>
                <span className="rating-count">(120 reviews)</span>
              </div>
            </div>
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-sizes">
            <h3>Select Size</h3>
            <div className="size-options">
              {product.size.map((size) => (
                <button
                  key={size}
                  className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="product-quantity">
            <h3>Quantity</h3>
            <div className="quantity-selector">
              <button
                className="quantity-btn"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="quantity-value">{quantity}</span>
              <button
                className="quantity-btn"
                onClick={() => setQuantity(quantity + 1)}
                disabled={quantity >= product.stock}
              >
                +
              </button>
              <span className="stock-info">{product.stock} items in stock</span>
            </div>
          </div>

          <div className="product-price-section">
            <div className="price-container">
              <span className="current-price">${product.discountedPrice}</span>
              {product.oldPrice && (
                <span className="old-price">${product.oldPrice}</span>
              )}
            </div>
          </div>

          <div className="product-actions">
            <button className="add-cart-btn" onClick={handleAddToCart}>
              <FaShoppingCart /> Add to Cart
            </button>
            <button className="buy-now-btn" onClick={() => {
              handleAddToCart();
              navigate('/cart');
            }}>
              Buy Now
            </button>
          </div>

          <div className="product-extra-actions">
            <button className={`wishlist-btn ${isWishlist ? 'active' : ''}`} onClick={() => setIsWishlist(!isWishlist)}>
              <FaHeart /> {isWishlist ? 'Added to Wishlist' : 'Add to Wishlist'}
            </button>
            <button className="share-btn" onClick={handleShare}>
              <FaShareAlt /> Share
            </button>
          </div>

          <div className="product-features">
            <div className="feature">
              <FaTruck />
              <div>
                <h4>Free Shipping</h4>
                <p>On orders over $50</p>
              </div>
            </div>
            <div className="feature">
              <FaShieldAlt />
              <div>
                <h4>2-Year Warranty</h4>
                <p>Quality guarantee</p>
              </div>
            </div>
            <div className="feature">
              <FaExchangeAlt />
              <div>
                <h4>30-Day Returns</h4>
                <p>Easy returns policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="product-specs">
        <h2>Product Specifications</h2>
        <div className="specs-grid">
          <div className="spec-item">
            <span className="spec-label">Brand</span>
            <span className="spec-value">{product.brand}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Category</span>
            <span className="spec-value">{product.category}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Type</span>
            <span className="spec-value">{product.type}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Material</span>
            <span className="spec-value">Premium Quality</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
