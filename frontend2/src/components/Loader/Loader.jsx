import './Loader.css';

// Main Loader Component
export const Loader = () => {
  return (
    <div className="loader-overlay">
      <div className="loader-container">
        <div className="loader">
          <div className="loader-spinner">
            <div className="spinner-ring"></div>
            <div className="spinner-ring"></div>
            <div className="spinner-ring"></div>
            <div className="spinner-center"></div>
          </div>
          <div className="loader-text">Loading...</div>
        </div>
      </div>
    </div>
  );
};

// Page Loader Component
export const PageLoader = () => {
  return (
    <div className="page-loader">
      <div className="page-loader-content">
        <div className="page-loader-spinner"></div>
        <p>Loading AuraFit</p>
      </div>
    </div>
  );
};

// Product Loader Component
export const ProductLoader = ({ count = 4 }) => {
  return (
    <div className="product-loader-grid">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="product-loader-card">
          <div className="product-loader-image loading-shimmer"></div>
          <div className="product-loader-content">
            <div className="product-loader-title loading-shimmer"></div>
            <div className="product-loader-category loading-shimmer"></div>
            <div className="product-loader-price loading-shimmer"></div>
            <div className="product-loader-button loading-shimmer"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Button Loader Component
export const ButtonLoader = ({ text = "Loading..." }) => {
  return (
    <div className="button-loader">
      <div className="button-loader-spinner"></div>
      <span>{text}</span>
    </div>
  );
};

// Table Loader Component
export const TableLoader = ({ rows = 5, columns = 4 }) => {
  return (
    <div className="table-loader">
      <div className="table-loader-header loading-shimmer"></div>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="table-loader-row">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <div key={colIndex} className="table-loader-cell loading-shimmer"></div>
          ))}
        </div>
      ))}
    </div>
  );
};

// Default export (optional)
export default Loader;