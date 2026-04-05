import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Login() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple hardcoded password for demo purposes
    if (password === 'admin123') {
      localStorage.setItem('admin_auth', 'true');
      navigate('/admin');
    } else {
      setError('Invalid password. Try "admin123"');
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-dark-800 border border-gray-800 rounded-sm p-8 shadow-2xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif text-gold-500 mb-2">LUMINA</h1>
          <p className="text-gray-400">Admin Portal Login</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-dark-900 border border-gray-700 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
              placeholder="Enter admin password"
            />
            {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-gold-500 hover:bg-gold-400 text-dark-900 font-medium py-3 rounded-sm transition-colors"
          >
            Login
          </button>
        </form>
      </motion.div>
    </div>
  );
}
