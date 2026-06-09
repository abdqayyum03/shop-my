// eslint-disable
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', phone: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axios.post('http://localhost:5000/api/auth/register', formData);
      navigate('/verify-otp', { state: { email: formData.email } });
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gray-50 flex items-center justify-center px-4'>
      <div className='bg-white rounded-2xl shadow-lg p-8 w-full max-w-md'>
        <h2 className='text-3xl font-bold text-gray-800 mb-2'>Create Account</h2>
        <p className='text-gray-500 mb-6'>Join ShopMY today!</p>

        {error && (
          <div className='bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm'>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className='mb-4'>
            <label className='block text-sm font-semibold text-gray-700 mb-2'>
              Full Name
            </label>
            <input
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
              type='text'
              name='name'
              placeholder='John Doe'
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className='mb-4'>
            <label className='block text-sm font-semibold text-gray-700 mb-2'>
              Email
            </label>
            <input
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
              type='email'
              name='email'
              placeholder='john@example.com'
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className='mb-4'>
            <label className='block text-sm font-semibold text-gray-700 mb-2'>
              Password
            </label>
            <input
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
              type='password'
              name='password'
              placeholder='Minimum 6 characters'
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className='mb-6'>
            <label className='block text-sm font-semibold text-gray-700 mb-2'>
              Phone Number
            </label>
            <input
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
              type='text'
              name='phone'
              placeholder='e.g. 0123456789'
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          <button
            className='w-full bg-amber-500 text-white py-3 rounded-lg font-bold text-lg hover:bg-amber-600 transition-colors disabled:opacity-50'
            type='submit'
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <p className='text-center mt-4 text-sm text-gray-500'>
          Already have an account?{' '}
          <a href='/login' className='text-amber-500 font-bold hover:underline'>
            Login here
          </a>
        </p>
      </div>
    </div>
  );
}

export default Register;