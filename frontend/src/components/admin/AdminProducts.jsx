/* eslint-disable */
import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

function AdminProducts() {
  const { token } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '', description: '', price: '',
    category: 'Electronics', stock: ''
  });
  const [images, setImages] = useState([]);

  const categories = ['Electronics', 'Clothing', 'Food', 'Books', 'Sports', 'Beauty', 'Home', 'Others'];

  const config = { headers: { Authorization: `Bearer ${token}` } };

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products');
      setProducts(res.data);
    } catch {
      setError('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => data.append(key, formData[key]));
      images.forEach(image => data.append('images', image));

      await axios.post('http://localhost:5000/api/products', data, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      setMessage('Product added successfully! 🎉');
      setShowForm(false);
      setFormData({ name: '', description: '', price: '', category: 'Electronics', stock: '' });
      setImages([]);
      fetchProducts();
    } catch {
      setError('Failed to add product');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, config);
      setMessage('Product deleted successfully!');
      fetchProducts();
    } catch {
      setError('Failed to delete product');
    }
  };

  if (loading) return (
    <div className='flex items-center justify-center min-h-screen'>
      <p className='text-xl text-gray-400'>Loading products...</p>
    </div>
  );

  return (
    <div className='min-h-screen bg-gray-50 py-10'>
      <div className='max-w-7xl mx-auto px-4'>
        <div className='flex justify-between items-center mb-8'>
          <h1 className='text-3xl font-bold text-gray-800'>Manage Products 📦</h1>
          <button
            className='bg-amber-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-amber-600 transition-colors'
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Add Product'}
          </button>
        </div>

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

        {/* Add Product Form */}
        {showForm && (
          <div className='bg-white rounded-2xl shadow-sm p-6 mb-8'>
            <h2 className='text-xl font-bold text-gray-800 mb-4'>Add New Product</h2>
            <form onSubmit={handleSubmit}>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    Product Name
                  </label>
                  <input
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
                    type='text'
                    name='name'
                    placeholder='e.g. Samsung Galaxy S24'
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    Category
                  </label>
                  <select
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
                    name='category'
                    value={formData.category}
                    onChange={handleChange}
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    Price (RM)
                  </label>
                  <input
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
                    type='number'
                    name='price'
                    placeholder='e.g. 3999'
                    value={formData.price}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    Stock
                  </label>
                  <input
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
                    type='number'
                    name='stock'
                    placeholder='e.g. 50'
                    value={formData.stock}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className='md:col-span-2'>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    Description
                  </label>
                  <textarea
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
                    name='description'
                    placeholder='Describe the product...'
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                    required
                  />
                </div>
                <div className='md:col-span-2'>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    Product Images
                  </label>
                  <input
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none'
                    type='file'
                    accept='image/*'
                    multiple
                    onChange={(e) => setImages(Array.from(e.target.files))}
                    required
                  />
                </div>
              </div>
              <button
                className='mt-4 bg-amber-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-amber-600 transition-colors'
                type='submit'
              >
                Add Product
              </button>
            </form>
          </div>
        )}

        {/* Products Table */}
        <div className='bg-white rounded-2xl shadow-sm p-6'>
          <h2 className='text-xl font-bold text-gray-800 mb-4'>
            All Products ({products.length})
          </h2>
          {products.length === 0 ? (
            <p className='text-gray-400 text-center py-8'>No products yet!</p>
          ) : (
            <div className='overflow-x-auto'>
              <table className='w-full text-sm'>
                <thead>
                  <tr className='text-gray-500 border-b'>
                    <th className='text-left py-3'>Image</th>
                    <th className='text-left py-3'>Name</th>
                    <th className='text-left py-3'>Category</th>
                    <th className='text-left py-3'>Price</th>
                    <th className='text-left py-3'>Stock</th>
                    <th className='text-left py-3'>Rating</th>
                    <th className='text-left py-3'>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(product => (
                    <tr key={product._id} className='border-b hover:bg-gray-50'>
                      <td className='py-3'>
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className='w-12 h-12 object-cover rounded-lg'
                        />
                      </td>
                      <td className='py-3 font-medium text-gray-800'>
                        {product.name}
                      </td>
                      <td className='py-3'>
                        <span className='bg-amber-50 text-amber-600 px-2 py-1 rounded-full text-xs font-bold'>
                          {product.category}
                        </span>
                      </td>
                      <td className='py-3 font-bold'>
                        RM {product.price.toLocaleString()}
                      </td>
                      <td className='py-3'>
                        <span className={`font-bold ${
                          product.stock === 0 ? 'text-red-500' :
                          product.stock <= 10 ? 'text-orange-500' : 'text-green-500'
                        }`}>
                          {product.stock}
                        </span>
                      </td>
                      <td className='py-3'>
                        ⭐ {product.ratings > 0 ? product.ratings.toFixed(1) : 'N/A'}
                      </td>
                      <td className='py-3'>
                        <button
                          className='bg-red-50 text-red-500 px-3 py-1 rounded-lg text-xs font-bold hover:bg-red-100 transition-colors'
                          onClick={() => handleDelete(product._id)}
                        >
                          Delete
                        </button>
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

export default AdminProducts;