// eslint-disable 
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function Profile() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className='min-h-screen bg-gray-50 py-10'>
      <div className='max-w-2xl mx-auto px-4'>
        <h1 className='text-3xl font-bold text-gray-800 mb-8'>My Profile 👤</h1>

        <div className='bg-white rounded-2xl shadow-sm p-8'>
          {/* Avatar */}
          <div className='flex items-center gap-6 mb-8'>
            <div className='w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center text-white text-3xl font-bold'>
              {user?.name?.charAt(0)}
            </div>
            <div>
              <h2 className='text-2xl font-bold text-gray-800'>{user?.name}</h2>
              <p className='text-gray-500'>{user?.email}</p>
              <span className={`text-xs font-bold px-3 py-1 rounded-full mt-1 inline-block ${
                user?.role === 'admin'
                  ? 'bg-purple-100 text-purple-600'
                  : 'bg-amber-100 text-amber-600'
              }`}>
                {user?.role?.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className='grid grid-cols-2 gap-4 mb-8'>
            <a
              href='/my-orders'
              className='bg-amber-50 rounded-xl p-4 text-center hover:bg-amber-100 transition-colors'
            >
              <span className='text-3xl'>📦</span>
              <p className='font-bold text-gray-800 mt-2'>My Orders</p>
            </a>
            <a
              href='/cart'
              className='bg-amber-50 rounded-xl p-4 text-center hover:bg-amber-100 transition-colors'
            >
              <span className='text-3xl'>🛒</span>
              <p className='font-bold text-gray-800 mt-2'>My Cart</p>
            </a>
          </div>

          <button
            onClick={logout}
            className='w-full bg-red-50 text-red-500 py-3 rounded-xl font-bold hover:bg-red-100 transition-colors'
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;