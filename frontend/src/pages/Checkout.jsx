// eslint-disable 
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const stripePromise = loadStripe('pk_test_51Tfjf51X681RuWfDjZ8JuOV0cofnen6pY2TfA2YThy9cOEHwxWfhdiIB2e06y2CvrxR2LtSMFiQwnoMa67jWapHx00nwHTOsvE');

function CheckoutForm() {
  const { token } = useContext(AuthContext);
  const { cart, cartTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();

  const [shippingAddress, setShippingAddress] = useState({
    street: '', city: '', state: '', postcode: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const shippingPrice = cartTotal >= 100 ? 0 : 10;
  const totalPrice = cartTotal + shippingPrice;

  const handleChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError('');

    try {
      // Create payment method
      const { error: stripeError, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: elements.getElement(CardElement)
      });

      if (stripeError) {
        setError(stripeError.message);
        setLoading(false);
        return;
      }

      // Create order
      const orderItems = cart.map(item => ({
        product: item._id,
        quantity: item.quantity
      }));

      const res = await axios.post(
        'http://localhost:5000/api/orders',
        {
          items: orderItems,
          shippingAddress,
          paymentMethodId: paymentMethod.id
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      clearCart();
      navigate('/order-success', { state: { order: res.data } });

    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Shipping Address */}
      <div className='bg-white rounded-2xl shadow-sm p-6 mb-6'>
        <h2 className='text-xl font-bold text-gray-800 mb-4'>
          📦 Shipping Address
        </h2>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          <div className='md:col-span-2'>
            <label className='block text-sm font-semibold text-gray-700 mb-2'>
              Street Address
            </label>
            <input
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
              type='text'
              name='street'
              placeholder='e.g. 123 Jalan Bukit Bintang'
              value={shippingAddress.street}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className='block text-sm font-semibold text-gray-700 mb-2'>City</label>
            <input
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
              type='text'
              name='city'
              placeholder='e.g. Kuala Lumpur'
              value={shippingAddress.city}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className='block text-sm font-semibold text-gray-700 mb-2'>State</label>
            <select
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
              name='state'
              value={shippingAddress.state}
              onChange={handleChange}
              required
            >
              <option value=''>Select State</option>
              <option>Wilayah Persekutuan</option>
              <option>Selangor</option>
              <option>Johor</option>
              <option>Penang</option>
              <option>Perak</option>
              <option>Sabah</option>
              <option>Sarawak</option>
              <option>Kedah</option>
              <option>Kelantan</option>
              <option>Pahang</option>
              <option>Terengganu</option>
              <option>Negeri Sembilan</option>
              <option>Melaka</option>
              <option>Perlis</option>
            </select>
          </div>
          <div>
            <label className='block text-sm font-semibold text-gray-700 mb-2'>Postcode</label>
            <input
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
              type='text'
              name='postcode'
              placeholder='e.g. 50200'
              value={shippingAddress.postcode}
              onChange={handleChange}
              required
            />
          </div>
        </div>
      </div>

      {/* Payment */}
      <div className='bg-white rounded-2xl shadow-sm p-6 mb-6'>
        <h2 className='text-xl font-bold text-gray-800 mb-4'>
          💳 Payment Details
        </h2>
        <div className='border border-gray-300 rounded-lg p-4'>
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#374151',
                  '::placeholder': { color: '#9ca3af' }
                }
              }
            }}
          />
        </div>
        <p className='text-xs text-gray-400 mt-2'>
          🔒 Your payment is secured by Stripe
        </p>
        <div className='mt-3 p-3 bg-blue-50 rounded-lg'>
          <p className='text-xs text-blue-600 font-medium'>
            Test Card: 4242 4242 4242 4242 | Any future date | Any CVC
          </p>
        </div>
      </div>

      {/* Order Summary */}
      <div className='bg-white rounded-2xl shadow-sm p-6 mb-6'>
        <h2 className='text-xl font-bold text-gray-800 mb-4'>🧾 Order Summary</h2>
        <div className='space-y-2 mb-4'>
          {cart.map(item => (
            <div key={item._id} className='flex justify-between text-gray-600'>
              <span>{item.name} x{item.quantity}</span>
              <span>RM {(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
        </div>
        <div className='border-t pt-3 space-y-2'>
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
          <div className='flex justify-between font-bold text-lg text-gray-800 pt-2 border-t'>
            <span>Total</span>
            <span>RM {totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {error && (
        <div className='bg-red-50 text-red-600 p-4 rounded-lg mb-4'>
          {error}
        </div>
      )}

      <button
        className='w-full bg-amber-500 text-white py-4 rounded-xl font-bold text-xl hover:bg-amber-600 transition-colors disabled:opacity-50'
        type='submit'
        disabled={loading || !stripe}
      >
        {loading ? 'Processing Payment...' : `Pay RM ${totalPrice.toFixed(2)}`}
      </button>
    </form>
  );
}

function Checkout() {
  return (
    <div className='min-h-screen bg-gray-50 py-10'>
      <div className='max-w-2xl mx-auto px-4'>
        <h1 className='text-3xl font-bold text-gray-800 mb-8'>Checkout 💳</h1>
        <Elements stripe={stripePromise}>
          <CheckoutForm />
        </Elements>
      </div>
    </div>
  );
}

export default Checkout;