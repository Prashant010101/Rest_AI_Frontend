import React, { useState } from 'react';
import api from '../api';
import { Link, useNavigate } from 'react-router-dom';
import UserForm from '../components/UserForm';

const Register = () => {
  const [message, setMessage] = useState('')
  const navigate = useNavigate();

  const handleSave = async (formData) => {
    try{
      const response = await api.post('/users', { user: formData });
      setMessage(response.data.message || 'Registration successful! Please verify your email')
    }
    catch(error){
      setMessage(error.response?.data?.errors?.join(', ') || 'Registration failed.')
    }
  }

  return(
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-amber-100 to-yellow-100 px-6">
      <div className="bg-white shadow-xl rounded-3xl max-w-md w-full p-10">
        <h2 className="text-4xl font-bold text-amber-700 mb-6 text-center">Register</h2>
        {message && (
          <p
            className={`mb-6 text-center font-medium ${
              message.includes('successful') ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {message}
          </p>
        )}
        <UserForm onSave={handleSave} />
        <p className="mt-6 text-center text-amber-700">
          Back to{' '}
          <Link to="/Login" className="font-semibold hover:underline">
            login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
