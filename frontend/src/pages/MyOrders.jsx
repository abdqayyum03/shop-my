/* eslint-disable */
import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

function MyOrders() {
  const { token } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/orders/myorders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(res.data);
      } catch {
        console.log('Failed to fetch orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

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
      <div className='max-w-4xl mx-auto px-4'>
        <h1 className='text-3xl font-bold text-gray-800 mb-8'>My Orders 📦</h1>

        {orders.length === 0 ? (
          <div className='bg-white rounded-2xl shadow-sm p-10 text-center'>
            <span className='text-6xl'>📦</span>
            <p className='text-xl text-gray-400 mt-4'>No orders yet!</p>
            <a
              href='/'
              className='inline-block mt-4 bg-amber-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-amber-600 transition-colors'
            >
              Start Shopping
            </a>
          </div>
        ) : (
          <div className='space-y-4'>
            {orders.map(order => (
              <div key={order._id} className='bg-white rounded-2xl shadow-sm p-6'>
                <div className='flex justify-between items-start mb-4'>
                  <div>
                    <p className='text-sm text-gray-400'>Order ID</p>
                    <p className='font-mono text-sm font-bold text-gray-800'>
                      {order._id}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>

                {/* Order Items */}
                <div className='space-y-3 mb-4'>
                  {order.items.map(item => (
                    <div key={item._id} className='flex items-center gap-3'>
                      <img
                        src={item.image}
                        alt={item.name}
                        className='w-16 h-16 object-cover rounded-lg'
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

                <div className='border-t pt-4 flex justify-between items-center'>
                  <div>
                    <p className='text-sm text-gray-500'>
                      Ordered on {new Date(order.createdAt).toLocaleDateString('en-MY')}
                    </p>
                    <p className='text-sm text-gray-500'>
                      {order.shippingAddress.city}, {order.shippingAddress.state}
                    </p>
                  </div>
                  <div className='text-right'>
                    <p className='text-sm text-gray-500'>Total</p>
                    <p className='text-xl font-bold text-amber-500'>
                      RM {order.totalPrice.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;