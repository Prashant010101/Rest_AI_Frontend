import React, { useState } from 'react';
import api from '../api';
import { Link, useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const response = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', response.data.token);
      setMessage('Login successful!');
      if (onLogin) onLogin();
      navigate('/profile');
    } catch (error) {
      setMessage('Login failed.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-amber-100 to-yellow-100">
      <div className="bg-white shadow-xl rounded-3xl max-w-md w-full p-10">
        <h1 className="text-4xl font-bold text-amber-700 text-center mb-6">Resto_AI</h1>
        <h2 className="text-2xl font-semibold text-amber-600 mb-8 text-center">Sign In</h2>
        {message && (
          <p className={`mb-6 text-center font-medium ${
            message === 'Login successful!' ? 'text-green-600' : 'text-red-600'}`}>
            {message}
          </p>
        )}
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="email"
            placeholder="Email"
            onChange={e => setEmail(e.target.value)}
            required
            className="w-full px-5 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-amber-300 transition placeholder-amber-400"
          />
          <input
            type="password"
            placeholder="Password"
            onChange={e => setPassword(e.target.value)}
            required
            className="w-full px-5 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-amber-300 transition placeholder-amber-400"
          />
          <button
            type="submit"
            className="w-full py-3 bg-amber-600 text-white rounded-xl font-semibold hover:bg-amber-700 transition"
          >
            Login
          </button>
        </form>
        <p className="mt-6 text-center text-amber-700">
          Don't have an account?{' '}
          <Link to="/Register" className="font-semibold hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
