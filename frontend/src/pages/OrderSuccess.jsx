// eslint-disable 
import { useLocation } from 'react-router-dom';

function OrderSuccess() {
  const location = useLocation();
  const order = location.state?.order;

  return (
    <div className='min-h-screen bg-gray-50 flex items-center justify-center px-4'>
      <div className='bg-white rounded-2xl shadow-lg p-10 max-w-lg w-full text-center'>
        <div className='text-8xl mb-4'>🎉</div>
        <h1 className='text-3xl font-bold text-gray-800 mb-2'>
          Order Placed Successfully!
        </h1>
        <p className='text-gray-500 mb-6'>
          Thank you for shopping with ShopMY!
        </p>

        {order && (
          <div className='bg-amber-50 rounded-xl p-4 mb-6 text-left'>
            <p className='text-sm text-gray-600 mb-1'>
              <span className='font-semibold'>Order ID:</span> {order._id}
            </p>
            <p className='text-sm text-gray-600 mb-1'>
              <span className='font-semibold'>Total Paid:</span> RM {order.totalPrice.toFixed(2)}
            </p>
            <p className='text-sm text-gray-600 mb-1'>
              <span className='font-semibold'>Status:</span>{' '}
              <span className='text-amber-500 font-bold'>{order.status}</span>
            </p>
            <p className='text-sm text-gray-600'>
              <span className='font-semibold'>Shipping to:</span>{' '}
              {order.shippingAddress.street}, {order.shippingAddress.city}
            </p>
          </div>
        )}

        <div className='flex gap-4'>
          <a
            href='/my-orders'
            className='flex-1 bg-amber-500 text-white py-3 rounded-xl font-bold hover:bg-amber-600 transition-colors'
          >
            View My Orders
          </a>

          <a
            href='/'
            className='flex-1 border-2 border-amber-500 text-amber-500 py-3 rounded-xl font-bold hover:bg-amber-50 transition-colors'
          >
            Continue Shopping
          </a>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;