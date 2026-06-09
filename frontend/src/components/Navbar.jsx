// eslint-disable 
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);

  return (
    <nav className='bg-amber-500 shadow-lg'>
      <div className='max-w-7xl mx-auto px-4 py-3 flex justify-between items-center'>
        {/* Logo */}
        <a href='/' className='text-white text-2xl font-bold'>
          🛍️ ShopMY
        </a>

        {/* Nav Links */}
        <div className='flex items-center gap-6'>
          <a href='/' className='text-white hover:text-amber-100 font-medium'>
            Home
          </a>

          {/* Cart */}
          <a href='/cart' className='relative text-white hover:text-amber-100'>
            🛒
            {cartCount > 0 && (
              <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'>
                {cartCount}
              </span>
            )}
          </a>

          {!user ? (
            <>
              <a href='/login' className='text-white hover:text-amber-100 font-medium'>
                Login
              </a>
              <a href='/register' className='bg-white text-amber-500 px-4 py-2 rounded-lg font-bold hover:bg-amber-50'>
                Register
              </a>
            </>
          ) : (
            <>
              {user.role === 'admin' && (
                <a href='/admin' className='text-white hover:text-amber-100 font-medium'>
                  Admin
                </a>
              )}
              <a href='/my-orders' className='text-white hover:text-amber-100 font-medium'>
                My Orders
              </a>
              <a href='/profile' className='text-white hover:text-amber-100 font-medium'>
                {user.name}
              </a>
              <button
                onClick={logout}
                className='bg-white text-amber-500 px-4 py-2 rounded-lg font-bold hover:bg-amber-50'
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;