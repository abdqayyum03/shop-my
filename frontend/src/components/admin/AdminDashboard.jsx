/* eslint-disable */
import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

function AdminDashboard() {
  const { token } = useContext(AuthContext);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    totalProducts: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersRes, productsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/orders', {
            headers: { Authorization: `Bearer ${token}` }
          }),
          axios.get('http://localhost:5000/api/products')
        ]);

        const orders = ordersRes.data;
        const products = productsRes.data;

        setStats({
          totalOrders: orders.length,
          totalRevenue: orders.reduce((sum, o) => sum + o.totalPrice, 0),
          pendingOrders: orders.filter(o => o.status === 'Pending').length,
          totalProducts: products.length
        });

        setRecentOrders(orders.slice(0, 5));
      } catch {
        console.log('Failed to fetch dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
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
      <p className='text-xl text-gray-400'>Loading dashboard...</p>
    </div>
  );

  return (
    <div className='min-h-screen bg-gray-50 py-10'>
      <div className='max-w-7xl mx-auto px-4'>
        <h1 className='text-3xl font-bold text-gray-800 mb-8'>
          Admin Dashboard 👔
        </h1>

        {/* Stats Cards */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10'>
          <div className='bg-amber-500 text-white rounded-2xl p-6'>
            <p className='text-amber-100 text-sm mb-1'>Total Revenue</p>
            <h2 className='text-3xl font-bold'>
              RM {stats.totalRevenue.toLocaleString()}
            </h2>
          </div>
          <div className='bg-blue-500 text-white rounded-2xl p-6'>
            <p className='text-blue-100 text-sm mb-1'>Total Orders</p>
            <h2 className='text-3xl font-bold'>{stats.totalOrders}</h2>
          </div>
          <div className='bg-yellow-500 text-white rounded-2xl p-6'>
            <p className='text-yellow-100 text-sm mb-1'>Pending Orders</p>
            <h2 className='text-3xl font-bold'>{stats.pendingOrders}</h2>
          </div>
          <div className='bg-green-500 text-white rounded-2xl p-6'>
            <p className='text-green-100 text-sm mb-1'>Total Products</p>
            <h2 className='text-3xl font-bold'>{stats.totalProducts}</h2>
          </div>
        </div>

        {/* Quick Links */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-10'>
          <a
            href='/admin/products'
            className='bg-white rounded-2xl shadow-sm p-6 flex items-center gap-4 hover:shadow-md transition-shadow'
          >
            <span className='text-4xl'>📦</span>
            <div>
              <h3 className='text-lg font-bold text-gray-800'>Manage Products</h3>
              <p className='text-gray-500 text-sm'>Add, edit or delete products</p>
            </div>
          </a>

          <a
            href='/admin/orders'
            className='bg-white rounded-2xl shadow-sm p-6 flex items-center gap-4 hover:shadow-md transition-shadow'
          >
            <span className='text-4xl'>🛍️</span>
            <div>
              <h3 className='text-lg font-bold text-gray-800'>Manage Orders</h3>
              <p className='text-gray-500 text-sm'>View and update order status</p>
            </div>
          </a>
        </div>

        {/* Recent Orders */}
        <div className='bg-white rounded-2xl shadow-sm p-6'>
          <h2 className='text-xl font-bold text-gray-800 mb-4'>Recent Orders</h2>
          {recentOrders.length === 0 ? (
            <p className='text-gray-400 text-center py-4'>No orders yet!</p>
          ) : (
            <div className='overflow-x-auto'>
              <table className='w-full text-sm'>
                <thead>
                  <tr className='text-gray-500 border-b'>
                    <th className='text-left py-3'>Order ID</th>
                    <th className='text-left py-3'>Customer</th>
                    <th className='text-left py-3'>Total</th>
                    <th className='text-left py-3'>Status</th>
                    <th className='text-left py-3'>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map(order => (
                    <tr key={order._id} className='border-b hover:bg-gray-50'>
                      <td className='py-3 font-mono text-xs'>
                        {order._id.slice(-8)}...
                      </td>
                      <td className='py-3'>{order.user?.name || 'N/A'}</td>
                      <td className='py-3 font-bold'>
                        RM {order.totalPrice.toFixed(2)}
                      </td>
                      <td className='py-3'>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className='py-3 text-gray-500'>
                        {new Date(order.createdAt).toLocaleDateString('en-MY')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;