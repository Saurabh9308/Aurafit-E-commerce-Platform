import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { productAPI } from '../../services/api';
import { FaFilter, FaSortAmountDown, FaSortAmountUp, FaStar, FaTimes } from 'react-icons/fa';
import './Products.css';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  
  const [filters, setFilters] = useState({
    keyword: searchParams.get('keyword') || '',
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sort: searchParams.get('sort') || 'newest',
    page: 1,
    limit: 12
  });

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      try {
        const params = Object.fromEntries(searchParams);
        const response = await productAPI.getAll(params);
        setProducts(response.data.products);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };
    run();
    window.scrollTo(0, 0);
  }, [searchParams]);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value, page: 1 };
    setFilters(newFilters);
    
    const newParams = new URLSearchParams();
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v && k !== 'page' && k !== 'limit') {
        newParams.set(k, v);
      }
    });
    
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setFilters({
      keyword: '',
      category: '',
      minPrice: '',
      maxPrice: '',
      sort: 'newest',
      page: 1,
      limit: 12
    });
    setSearchParams({});
  };

  const sortOptions = [
    { value: 'newest', label: 'Newest', icon: <FaSortAmountDown /> },
    { value: 'price_asc', label: 'Price: Low to High', icon: <FaSortAmountUp /> },
    { value: 'price_desc', label: 'Price: High to Low', icon: <FaSortAmountDown /> }
  ];

  const categories = ['men', 'women', 'kids'];

  return (
    <div className="products-page">
      <div className="filters-toggle" onClick={() => setShowFilters(!showFilters)}>
        <FaFilter /> {showFilters ? 'Hide Filters' : 'Show Filters'}
      </div>

      <div className="products-container">
        <aside className={`filters-sidebar ${showFilters ? 'show' : ''}`}>
          <div className="filters-header">
            <h3>Filters</h3>
            <button onClick={clearFilters} className="clear-filters">
              Clear All <FaTimes />
            </button>
          </div>

          <div className="filter-group">
            <h4>Search</h4>
            <input
              type="text"
              placeholder="Search products..."
              value={filters.keyword}
              onChange={(e) => handleFilterChange('keyword', e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-group">
            <h4>Category</h4>
            <div className="category-filters">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`category-btn ${filters.category === cat ? 'active' : ''}`}
                  onClick={() => handleFilterChange('category', cat)}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Price Range</h4>
            <div className="price-inputs">
              <input
                type="number"
                placeholder="Min"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
              />
              <span>to</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
              />
            </div>
          </div>

          <div className="filter-group">
            <h4>Sort By</h4>
            <div className="sort-options">
              {sortOptions.map((option) => (
                <button
                  key={option.value}
                  className={`sort-btn ${filters.sort === option.value ? 'active' : ''}`}
                  onClick={() => handleFilterChange('sort', option.value)}
                >
                  {option.icon} {option.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <main className="products-main">
          <div className="products-header">
            <h1>Shop All Products</h1>
            <div className="results-info">
              Showing {products.length} products
            </div>
          </div>

          {loading ? (
            <div className="products-loading">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="product-skeleton shimmer"></div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="no-products">
              <FaStar size={60} />
              <h3>No products found</h3>
              <p>Try adjusting your filters or search terms</p>
              <button onClick={clearFilters} className="btn btn-primary">
                Clear Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Products;
