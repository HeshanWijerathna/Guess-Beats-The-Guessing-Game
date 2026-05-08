import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Mail, Lock } from 'lucide-react';
import { toast } from 'react-hot-toast'; 

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  
  
  const from = location.state?.from?.pathname || '/difficulty';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await login(email, password);
      navigate(from, { replace: true }); 
      toast.success('Welcome back!');
    } catch (err) {
      const message = err.message || 'Login failed. Please check your credentials.';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex justify-center items-center py-12 px-4">
      {/* --- "SUNRISE" THEME: .card is white, animate-fadeInUp --- */}
      <div className="card w-full max-w-md animate-fadeInUp">
        {/* --- "SUNRISE" THEME: text-gray-900 (dark text) --- */}
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
          Welcome Back!
        </h2>
        {error && (
          // --- "SUNRISE" THEME: Red error box ---
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4" role="alert">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
             {/* --- "SUNRISE" THEME: text-gray-400 --- */}
             <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              <Mail size={20} />
            </span>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field pl-11" 
              required
            />
          </div>
          <div className="relative">
             {/* --- "SUNRISE" THEME: text-gray-400 --- */}
             <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              <Lock size={20} />
            </span>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field pl-11"
              required
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary w-full text-lg" 
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        {/* --- "SUNRISE" THEME: text-gray-600 --- */}
        <p className="mt-6 text-center text-gray-600">
          Don't have an account?{' '}
           {/* --- "SUNRISE" THEME: text-primary (red) --- */}
          <Link to="/register" className="font-semibold text-primary hover:underline">
            Sign up now
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;