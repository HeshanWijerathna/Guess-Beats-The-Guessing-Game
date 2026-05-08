import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { User, Mail, Lock } from 'lucide-react';
import { toast } from 'react-hot-toast';

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (!username || !email || !password) {
        setError('All fields are required.');
        return;
    }

    setLoading(true);
    try {
      await register(username, email, password);
      navigate('/difficulty'); 
      toast.success(`Welcome, ${username}!`);
    } catch (err) {
      const message = err.message || 'Registration failed. Please try again.';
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
          Create an Account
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
              <User size={20} />
            </span>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input-field pl-11"
              required
            />
          </div>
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
              placeholder="Password (min 6 characters)"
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
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>
        {/* --- "SUNRISE" THEME: text-gray-600 --- */}
        <p className="mt-6 text-center text-gray-600">
          Already have an account?{' '}
          {/* --- "SUNRISE" THEME: text-primary (red) --- */}
          <Link to="/login" className="font-semibold text-primary hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;