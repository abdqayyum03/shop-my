/* eslint-disable */
import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

function AdminOrders() {
  const { token } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const config = { headers: { Authorization: `Bearer ${token}` } };

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/orders', config);
      setOrders(res.data);
    } catch {
      setError('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusUpdate = async (orderId, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/orders/${orderId}/status`,
        { status },
        config
      );
      setMessage(`Order status updated to ${status}!`);
      fetchOrders();
      setTimeout(() => setMessage(''), 3000);
    } catch {
      setError('Failed to update order status');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-600';
      case 'Processing': return 'bg-blue-100 text-blue-600';
      case 'Shipped': return 'bg-purple-100 text-purple-600';
      case 'Delivered': return 'bg-green-100 text-green-600';
      case 'Cancelled': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  if (loading) return (
    <div className='flex items-center justify-center min-h-screen'>
      <p className='text-xl text-gray-400'>Loading orders...</p>
    </div>
  );

  return (
    <div className='min-h-screen bg-gray-50 py-10'>
      <div className='max-w-7xl mx-auto px-4'>
        <h1 className='text-3xl font-bold text-gray-800 mb-8'>Manage Orders 🛍️</h1>

        {message && (
          <div className='bg-green-50 text-green-600 p-4 rounded-xl mb-6'>
            {message}
          </div>
        )}
        {error && (
          <div className='bg-red-50 text-red-600 p-4 rounded-xl mb-6'>
            {error}
          </div>
        )}

        {orders.length === 0 ? (
          <div className='bg-white rounded-2xl shadow-sm p-10 text-center'>
            <p className='text-xl text-gray-400'>No orders yet!</p>
          </div>
        ) : (
          <div className='space-y-4'>
            {orders.map(order => (
              <div key={order._id} className='bg-white rounded-2xl shadow-sm p-6'>
                <div className='flex justify-between items-start mb-4'>
                  <div>
                    <p className='text-xs text-gray-400'>Order ID</p>
                    <p className='font-mono text-sm font-bold text-gray-800'>
                      {order._id}
                    </p>
                    <p className='text-sm text-gray-500 mt-1'>
                      Customer: <span className='font-medium'>{order.user?.name}</span>
                    </p>
                    <p className='text-sm text-gray-500'>
                      Email: <span className='font-medium'>{order.user?.email}</span>
                    </p>
                  </div>
                  <div className='text-right'>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                    <p className='text-xl font-bold text-amber-500 mt-2'>
                      RM {order.totalPrice.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Order Items */}
                <div className='space-y-2 mb-4'>
                  {order.items.map(item => (
                    <div key={item._id} className='flex items-center gap-3 bg-gray-50 rounded-xl p-3'>
                      <img
                        src={item.image}
                        alt={item.name}
                        className='w-12 h-12 object-cover rounded-lg'
                      />
                      <div className='flex-1'>
                        <p className='font-medium text-gray-800'>{item.name}</p>
                        <p className='text-sm text-gray-500'>
                          RM {item.price.toLocaleString()} x {item.quantity}
                        </p>
                      </div>
                      <p className='font-bold text-gray-800'>
                        RM {(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Shipping Address */}
                <p className='text-sm text-gray-500 mb-4'>
                  📍 {order.shippingAddress.street}, {order.shippingAddress.city},
                  {order.shippingAddress.state} {order.shippingAddress.postcode}
                </p>

                {/* Update Status */}
                <div className='flex items-center gap-3 flex-wrap'>
                  <span className='text-sm font-semibold text-gray-700'>
                    Update Status:
                  </span>
                  {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(status => (
                    <button
                      key={status}
                      onClick={() => handleStatusUpdate(order._id, status)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                        order.status === status
                          ? 'bg-amber-500 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                <p className='text-xs text-gray-400 mt-3'>
                  Ordered on {new Date(order.createdAt).toLocaleDateString('en-MY')}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminOrders;