// eslint-disable
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useContext(CartContext);
  const shippingPrice = cartTotal >= 100 ? 0 : 10;
  const totalPrice = cartTotal + shippingPrice;

  if (cart.length === 0) return (
    <div className='min-h-screen bg-gray-50 flex flex-col items-center justify-center'>
      <span className='text-8xl mb-4'>🛒</span>
      <h2 className='text-2xl font-bold text-gray-800 mb-2'>Your cart is empty!</h2>
      <p className='text-gray-500 mb-6'>Add some products to get started</p>
      <a
        href='/'
        className='bg-amber-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-amber-600 transition-colors'
      >
        Browse Products
      </a>
    </div>
  );

  return (
    <div className='min-h-screen bg-gray-50 py-10'>
      <div className='max-w-5xl mx-auto px-4'>
        <h1 className='text-3xl font-bold text-gray-800 mb-8'>Shopping Cart 🛒</h1>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
          {/* Cart Items */}
          <div className='lg:col-span-2 space-y-4'>
            {cart.map(item => (
              <div key={item._id} className='bg-white rounded-2xl shadow-sm p-4 flex gap-4'>
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className='w-24 h-24 object-cover rounded-xl'
                />
                <div className='flex-1'>
                  <h3 className='font-bold text-gray-800'>{item.name}</h3>
                  <p className='text-amber-500 font-bold text-lg'>
                    RM {item.price.toLocaleString()}
                  </p>
                  <div className='flex items-center gap-3 mt-2'>
                    <div className='flex items-center border border-gray-300 rounded-lg'>
                      <button
                        className='px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-l-lg'
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span className='px-3 py-1 font-bold'>{item.quantity}</span>
                      <button
                        className='px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-r-lg'
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className='text-red-500 text-sm hover:underline'
                      onClick={() => removeFromCart(item._id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className='text-right'>
                  <p className='font-bold text-gray-800'>
                    RM {(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}

            <button
              className='text-red-500 text-sm hover:underline'
              onClick={clearCart}
            >
              Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className='bg-white rounded-2xl shadow-sm p-6 h-fit'>
            <h2 className='text-xl font-bold text-gray-800 mb-4'>Order Summary</h2>
            <div className='space-y-3 mb-4'>
              <div className='flex justify-between text-gray-600'>
                <span>Subtotal</span>
                <span>RM {cartTotal.toFixed(2)}</span>
              </div>
              <div className='flex justify-between text-gray-600'>
                <span>Shipping</span>
                <span className={shippingPrice === 0 ? 'text-green-500 font-medium' : ''}>
                  {shippingPrice === 0 ? 'FREE' : `RM ${shippingPrice.toFixed(2)}`}
                </span>
              </div>
              {shippingPrice > 0 && (
                <p className='text-xs text-gray-400'>
                  Free shipping on orders above RM100
                </p>
              )}
              <div className='border-t pt-3 flex justify-between font-bold text-lg text-gray-800'>
                <span>Total</span>
                <span>RM {totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <a
              href='/checkout'
              className='block w-full bg-amber-500 text-white py-3 rounded-xl font-bold text-center text-lg hover:bg-amber-600 transition-colors'
            >
              Proceed to Checkout →
            </a>
            <a
              href='/'
              className='block w-full text-center text-amber-500 font-medium mt-3 hover:underline'
            >
              Continue Shopping
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;