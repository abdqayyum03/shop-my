import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function ProtectedRoute({ children, adminOnly }) {
  const { user, loading } = useContext(AuthContext);

  if (loading) return (
    <div className='flex items-center justify-center min-h-screen'>
      <div className='text-xl text-gray-500'>Loading...</div>
    </div>
  );

  if (!user) return <Navigate to='/login' />;
  if (adminOnly && user.role !== 'admin') return <Navigate to='/' />;

  return children;
}

export default ProtectedRoute;