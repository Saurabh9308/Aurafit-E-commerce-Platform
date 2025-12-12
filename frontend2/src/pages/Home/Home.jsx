import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { productAPI } from '../../services/api';
import { FaArrowRight, FaTshirt, FaShippingFast, FaShieldAlt, FaTag } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAll({ limit: 8, sort: 'newest' });
      setProducts(response.data.products);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: <FaShippingFast />, title: 'Free Shipping', desc: 'On orders over $50' },
    { icon: <FaShieldAlt />, title: 'Secure Payment', desc: '100% secure transactions' },
    { icon: <FaTag />, title: 'Best Price', desc: 'Price match guarantee' },
    { icon: <FaTshirt />, title: 'Easy Returns', desc: '30-day return policy' }
  ];

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Elevate Your Style with <span className="highlight">Aurafit</span>
          </h1>
          <p className="hero-subtitle">
            Discover premium fitness apparel that combines comfort, style, and performance
          </p>
          <Link to="/products" className="hero-btn">
            Shop Now <FaArrowRight />
          </Link>
        </div>
        <div className="hero-image shimmer">
          <img src="" alt="" />
        </div>
      </section>

      <section className="features">
        {features.map((feature, index) => (
          <div key={index} className="feature-card slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        ))}
      </section>

      <section className="new-arrivals">
        <div className="section-header">
          <h2>New Arrivals</h2>
          <Link to="/products" className="view-all">
            View All <FaArrowRight />
          </Link>
        </div>
        
        {loading ? (
          <div className="products-loading">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="product-skeleton shimmer"></div>
            ))}
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          <Link to="/products?category=men" className="category-card men">
            <h3>Men's</h3>
            <p>Explore Collection</p>
          </Link>
          <Link to="/products?category=women" className="category-card women">
            <h3>Women's</h3>
            <p>Explore Collection</p>
          </Link>
          <Link to="/products?category=kids" className="category-card kids">
            <h3>Kid's</h3>
            <p>Explore Collection</p>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
