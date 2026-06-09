// eslint-disable 
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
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
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      login(res.data.user, res.data.token);
      if (res.data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      const errData = err.response?.data;
      if (errData?.needsVerification) {
        navigate('/verify-otp', { state: { email: errData.email } });
      } else {
        setError(errData?.message || 'Something went wrong');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gray-50 flex items-center justify-center px-4'>
      <div className='bg-white rounded-2xl shadow-lg p-8 w-full max-w-md'>
        <h2 className='text-3xl font-bold text-gray-800 mb-2'>Welcome Back!</h2>
        <p className='text-gray-500 mb-6'>Login to your ShopMY account</p>

        {error && (
          <div className='bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm'>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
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
          <div className='mb-6'>
            <label className='block text-sm font-semibold text-gray-700 mb-2'>
              Password
            </label>
            <input
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400'
              type='password'
              name='password'
              placeholder='Enter your password'
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <button
            className='w-full bg-amber-500 text-white py-3 rounded-lg font-bold text-lg hover:bg-amber-600 transition-colors disabled:opacity-50'
            type='submit'
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className='text-center mt-4 text-sm text-gray-500'>
          Don't have an account?{' '}
          <a href='/register' className='text-amber-500 font-bold hover:underline'>
            Register here
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;