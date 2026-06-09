/* eslint-disable */
import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');

  const categories = ['Electronics', 'Clothing', 'Food', 'Books', 'Sports', 'Beauty', 'Home', 'Others'];

  const fetchProducts = async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (category) params.category = category;
      if (sort) params.sort = sort;
      const res = await axios.get('http://localhost:5000/api/products', { params });
      setProducts(res.data);
    } catch {
      console.log('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  const handleReset = () => {
    setSearch('');
    setCategory('');
    setSort('');
    setTimeout(() => fetchProducts(), 100);
  };

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Hero Section */}
      <div className='bg-gradient-to-r from-amber-500 to-amber-600 py-16 px-4 text-center'>
        <h1 className='text-5xl font-bold text-white mb-4'>
          Welcome to ShopMY 🛍️
        </h1>
        <p className='text-amber-100 text-xl mb-8'>
          Your one-stop shop for everything you need in Malaysia
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className='max-w-3xl mx-auto flex gap-3 flex-wrap justify-center'>
          <input
            className='flex-1 min-w-64 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-white text-gray-800'
            type='text'
            placeholder='Search products...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className='px-4 py-3 rounded-xl focus:outline-none text-gray-800'
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value=''>All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <select
            className='px-4 py-3 rounded-xl focus:outline-none text-gray-800'
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value=''>Sort By</option>
            <option value='price_asc'>Price: Low to High</option>
            <option value='price_desc'>Price: High to Low</option>
            <option value='rating'>Top Rated</option>
          </select>
          <button
            className='bg-white text-amber-500 px-6 py-3 rounded-xl font-bold hover:bg-amber-50 transition-colors'
            type='submit'
          >
            Search
          </button>
          <button
            className='bg-transparent text-white border border-white px-6 py-3 rounded-xl font-bold hover:bg-amber-600 transition-colors'
            type='button'
            onClick={handleReset}
          >
            Reset
          </button>
        </form>
      </div>

      {/* Products Section */}
      <div className='max-w-7xl mx-auto px-4 py-12'>
        <h2 className='text-2xl font-bold text-gray-800 mb-6'>
          {products.length} Product{products.length !== 1 ? 's' : ''} Available
        </h2>

        {loading ? (
          <div className='text-center py-20 text-gray-400 text-xl'>
            Loading products...
          </div>
        ) : products.length === 0 ? (
          <div className='text-center py-20 bg-white rounded-2xl text-gray-400'>
            <p className='text-xl'>No products found!</p>
            <p className='text-sm mt-2'>Try different search terms</p>
          </div>
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
            {products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;