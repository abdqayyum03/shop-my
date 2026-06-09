/* eslint-disable */
import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

function ProductDetail() {
  const { id } = useParams();
  const { user, token } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchProduct = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/products/${id}`);
      setProduct(res.data);
    } catch {
      setError('Failed to load product');
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/products/${id}/reviews`);
      setReviews(res.data);
    } catch {
      console.log('Failed to fetch reviews');
    }
  };

  useEffect(() => {
    fetchProduct();
    fetchReviews();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setMessage('Added to cart successfully! 🛒');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewLoading(true);
    setError('');
    try {
      await axios.post(
        `http://localhost:5000/api/products/${id}/reviews`,
        { rating, comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage('Review submitted successfully!');
      setComment('');
      setRating(5);
      fetchProduct();
      fetchReviews();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading) return (
    <div className='flex items-center justify-center min-h-screen'>
      <p className='text-xl text-gray-400'>Loading product...</p>
    </div>
  );

  if (!product) return (
    <div className='flex items-center justify-center min-h-screen'>
      <p className='text-xl text-gray-400'>Product not found!</p>
    </div>
  );

  return (
    <div className='min-h-screen bg-gray-50 py-10'>
      <div className='max-w-6xl mx-auto px-4'>

        {/* Product Section */}
        <div className='bg-white rounded-2xl shadow-md p-8 mb-8'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
            {/* Product Image */}
            <div>
              <img
                src={product.images[0]}
                alt={product.name}
                className='w-full h-96 object-cover rounded-xl'
              />
              {product.images.length > 1 && (
                <div className='flex gap-2 mt-4'>
                  {product.images.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`${product.name} ${i + 1}`}
                      className='w-20 h-20 object-cover rounded-lg cursor-pointer border-2 border-gray-200 hover:border-amber-400'
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <span className='text-sm font-semibold text-amber-500 bg-amber-50 px-3 py-1 rounded-full'>
                {product.category}
              </span>
              <h1 className='text-3xl font-bold text-gray-800 mt-3 mb-2'>
                {product.name}
              </h1>

              {/* Ratings */}
              <div className='flex items-center gap-2 mb-4'>
                <div className='flex'>
                  {[1, 2, 3, 4, 5].map(star => (
                    <span
                      key={star}
                      className={star <= Math.round(product.ratings) ? 'text-amber-400' : 'text-gray-300'}
                    >
                      ⭐
                    </span>
                  ))}
                </div>
                <span className='text-gray-600 text-sm'>
                  {product.ratings > 0 ? product.ratings.toFixed(1) : 'No ratings'}
                  ({product.numReviews} reviews)
                </span>
              </div>

              <p className='text-gray-600 mb-6 leading-relaxed'>
                {product.description}
              </p>

              <p className='text-4xl font-bold text-gray-800 mb-4'>
                RM {product.price.toLocaleString()}
              </p>

              {/* Stock */}
              <p className={`text-sm font-medium mb-4 ${
                product.stock === 0 ? 'text-red-500' :
                product.stock <= 10 ? 'text-orange-500' : 'text-green-500'
              }`}>
                {product.stock === 0 ? '❌ Out of Stock' :
                 product.stock <= 10 ? `⚠️ Only ${product.stock} left` :
                 `✅ In Stock (${product.stock} available)`}
              </p>

              {/* Quantity */}
              {product.stock > 0 && (
                <div className='flex items-center gap-4 mb-6'>
                  <span className='text-gray-700 font-medium'>Quantity:</span>
                  <div className='flex items-center border border-gray-300 rounded-lg'>
                    <button
                      className='px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-l-lg'
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      -
                    </button>
                    <span className='px-4 py-2 font-bold'>{quantity}</span>
                    <button
                      className='px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-r-lg'
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              {message && (
                <div className='bg-green-50 text-green-600 p-3 rounded-lg mb-4 text-sm'>
                  {message}
                </div>
              )}

              <div className='flex gap-4'>
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`flex-1 py-3 rounded-xl font-bold text-lg transition-colors ${
                    product.stock === 0
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-amber-500 text-white hover:bg-amber-600'
                  }`}
                >
                  Add to Cart 🛒
                </button>
                <a
                  href='/cart'
                  className='flex-1 py-3 rounded-xl font-bold text-lg text-center border-2 border-amber-500 text-amber-500 hover:bg-amber-50 transition-colors'
                >
                  View Cart
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className='bg-white rounded-2xl shadow-md p-8'>
          <h2 className='text-2xl font-bold text-gray-800 mb-6'>
            Customer Reviews ({reviews.length})
          </h2>

          {/* Add Review Form */}
          {user && user.role === 'customer' && (
            <div className='bg-amber-50 rounded-xl p-6 mb-8'>
              <h3 className='text-lg font-bold text-gray-800 mb-4'>Write a Review</h3>
              {error && (
                <div className='bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm'>
                  {error}
                </div>
              )}
              <form onSubmit={handleReviewSubmit}>
                <div className='mb-4'>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    Rating
                  </label>
                  <select
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
                    <option value={4}>⭐⭐⭐⭐ Good</option>
                    <option value={3}>⭐⭐⭐ Average</option>
                    <option value={2}>⭐⭐ Poor</option>
                    <option value={1}>⭐ Terrible</option>
                  </select>
                </div>
                <div className='mb-4'>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    Comment
                  </label>
                  <textarea
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
                    placeholder='Share your experience with this product...'
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={3}
                    required
                  />
                </div>
                <button
                  className='bg-amber-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-amber-600 transition-colors disabled:opacity-50'
                  type='submit'
                  disabled={reviewLoading}
                >
                  {reviewLoading ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </div>
          )}

          {/* Reviews List */}
          {reviews.length === 0 ? (
            <div className='text-center py-10 text-gray-400'>
              No reviews yet. Be the first to review!
            </div>
          ) : (
            <div className='space-y-4'>
              {reviews.map(review => (
                <div key={review._id} className='border border-gray-100 rounded-xl p-4'>
                  <div className='flex items-center justify-between mb-2'>
                    <div className='flex items-center gap-2'>
                      <div className='w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold text-sm'>
                        {review.user?.name?.charAt(0)}
                      </div>
                      <span className='font-semibold text-gray-800'>
                        {review.user?.name}
                      </span>
                    </div>
                    <div className='flex'>
                      {[1, 2, 3, 4, 5].map(star => (
                        <span
                          key={star}
                          className={star <= review.rating ? 'text-amber-400' : 'text-gray-300'}
                        >
                          ⭐
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className='text-gray-600'>{review.comment}</p>
                  <p className='text-xs text-gray-400 mt-2'>
                    {new Date(review.createdAt).toLocaleDateString('en-MY')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;