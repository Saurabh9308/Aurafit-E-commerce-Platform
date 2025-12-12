import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { orderAPI } from '../../services/api';
import { TableLoader } from '../../components/Loader/Loader';
import { FaBox, FaShippingFast, FaCheckCircle, FaTimesCircle, FaEye, FaFileInvoice, FaClock } from 'react-icons/fa';
import toast from 'react-hot-toast';
import './Orders.css';

const Orders = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchOrders();
  }, [user, navigate]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderAPI.getMyOrders();
      setOrders(response.data.orders || []);
    } catch {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'processing':
        return <FaClock className="status-icon processing" />;
      case 'shipped':
        return <FaShippingFast className="status-icon shipped" />;
      case 'delivered':
        return <FaCheckCircle className="status-icon delivered" />;
      case 'cancelled':
        return <FaTimesCircle className="status-icon cancelled" />;
      default:
        return <FaBox className="status-icon" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'processing':
        return '#ffa502';
      case 'shipped':
        return '#2ed573';
      case 'delivered':
        return '#1e90ff';
      case 'cancelled':
        return '#ff4757';
      default:
        return '#666';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const filteredOrders = activeFilter === 'all' 
    ? orders 
    : orders.filter(order => order.orderStatus.toLowerCase() === activeFilter.toLowerCase());

  const orderStats = {
    total: orders.length,
    processing: orders.filter(o => o.orderStatus.toLowerCase() === 'processing').length,
    shipped: orders.filter(o => o.orderStatus.toLowerCase() === 'shipped').length,
    delivered: orders.filter(o => o.orderStatus.toLowerCase() === 'delivered').length
  };

  const filters = [
    { id: 'all', label: 'All Orders', count: orderStats.total },
    { id: 'processing', label: 'Processing', count: orderStats.processing },
    { id: 'shipped', label: 'Shipped', count: orderStats.shipped },
    { id: 'delivered', label: 'Delivered', count: orderStats.delivered }
  ];

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1><FaFileInvoice /> My Orders</h1>
        <p>Track and manage all your orders in one place</p>
      </div>

      <div className="orders-stats">
        <div className="stat-card">
          <div className="stat-icon total">
            <FaFileInvoice />
          </div>
          <div className="stat-content">
            <h3>{orderStats.total}</h3>
            <p>Total Orders</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon processing">
            <FaClock />
          </div>
          <div className="stat-content">
            <h3>{orderStats.processing}</h3>
            <p>Processing</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon shipped">
            <FaShippingFast />
          </div>
          <div className="stat-content">
            <h3>{orderStats.shipped}</h3>
            <p>Shipped</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon delivered">
            <FaCheckCircle />
          </div>
          <div className="stat-content">
            <h3>{orderStats.delivered}</h3>
            <p>Delivered</p>
          </div>
        </div>
      </div>

      <div className="orders-filters">
        {filters.map(filter => (
          <button
            key={filter.id}
            className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label}
            <span className="filter-count">{filter.count}</span>
          </button>
        ))}
      </div>

      <div className="orders-container">
        {loading ? (
          <TableLoader rows={5} columns={4} />
        ) : filteredOrders.length === 0 ? (
          <div className="no-orders">
            <div className="no-orders-icon">
              <FaBox size={64} />
            </div>
            <h3>No orders found</h3>
            <p>
              {activeFilter === 'all' 
                ? "You haven't placed any orders yet."
                : `You don't have any ${activeFilter} orders.`}
            </p>
            <Link to="/products" className="shop-btn">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {filteredOrders.map(order => (
              <div key={order._id} className="order-card fade-in">
                <div className="order-header">
                  <div className="order-info">
                    <h3>Order #{order._id.slice(-8).toUpperCase()}</h3>
                    <p className="order-date">Placed on {formatDate(order.createdAt)}</p>
                  </div>
                  <div className="order-status" style={{ color: getStatusColor(order.orderStatus) }}>
                    {getStatusIcon(order.orderStatus)}
                    <span>{order.orderStatus}</span>
                  </div>
                </div>

                <div className="order-items-preview">
                  {order.orderItems?.slice(0, 2).map((item, index) => (
                    <div key={index} className="preview-item">
                      <img src={item.image} alt={item.title} />
                      <div className="preview-info">
                        <h4>{item.title}</h4>
                        <p>Size: {item.size} · Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                  {order.orderItems?.length > 2 && (
                    <div className="more-items">
                      +{order.orderItems.length - 2} more items
                    </div>
                  )}
                </div>

                <div className="order-footer">
                  <div className="order-total">
                    <span>Total Amount:</span>
                    <span className="total-amount">${order.totalPrice?.toFixed(2)}</span>
                  </div>
                  <div className="order-actions">
                    <Link to={`/orders/${order._id}`} className="view-details-btn">
                      <FaEye /> View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
