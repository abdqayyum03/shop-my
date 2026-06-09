// eslint-disable 
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(product, 1);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className='bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden'>
      {/* Product Image */}
      <a href={`/products/${product._id}`}>
        <img
          src={product.images[0]}
          alt={product.name}
          className='w-full h-56 object-cover hover:scale-105 transition-transform duration-300'
        />
      </a>

      {/* Product Info */}
      <div className='p-4'>
        <span className='text-xs font-semibold text-amber-500 bg-amber-50 px-2 py-1 rounded-full'>
          {product.category}
        </span>
        <a href={`/products/${product._id}`}>
          <h3 className='text-gray-800 font-bold text-lg mt-2 hover:text-amber-500 transition-colors'>
            {product.name}
          </h3>
        </a>
        <p className='text-gray-500 text-sm mt-1 line-clamp-2'>
          {product.description}
        </p>

        {/* Ratings */}
        <div className='flex items-center gap-1 mt-2'>
          <span className='text-amber-400'>⭐</span>
          <span className='text-sm text-gray-600'>
            {product.ratings > 0 ? product.ratings.toFixed(1) : 'No reviews'}
          </span>
          <span className='text-xs text-gray-400'>({product.numReviews})</span>
        </div>

        {/* Price and Add to Cart */}
        <div className='flex items-center justify-between mt-4'>
          <p className='text-2xl font-bold text-gray-800'>
            RM {product.price.toLocaleString()}
          </p>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
              product.stock === 0
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-amber-500 text-white hover:bg-amber-600'
            }`}
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>

        {/* Stock indicator */}
        {product.stock > 0 && product.stock <= 10 && (
          <p className='text-red-500 text-xs mt-2'>
            ⚠️ Only {product.stock} left in stock!
          </p>
        )}
      </div>
    </div>
  );
}

export default ProductCard;