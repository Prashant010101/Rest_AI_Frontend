import React, { useState } from 'react';
import api from '../api'
import { Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    phone_number: '',
    role: 'customer',
  });
  const [message, setMessage] = useState('');
  const handleChange = e => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async e => { 
    e.preventDefault();
    try {
      const response = await api.post('/users', {user: formData});
      setMessage(response.data.message || 'Registration successful! Please verify your email.');
    }
    catch (error){
      setMessage(error.response?.data?.errors?.join(', ') || 'Registration failed.');
    }
  };
  return (
    <div>
      <h2>Register</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <input name="password_confirmation" type="password" placeholder="Confirm Password" onChange={handleChange} required />
        <input name="phone_number" placeholder="Phone Number" onChange={handleChange} />
        <select name="role" onChange={handleChange} value={formData.role}>
          <option value="customer">Customer</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit">Register</button>
      </form>
      <p>
        Back to <Link to="/Login">login</Link>
      </p>
    </div>
  );
};

export default Register;
