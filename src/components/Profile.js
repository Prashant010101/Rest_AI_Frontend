import React, { useEffect, useState } from 'react';
import api from '../api';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await api.get('/users/:id', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(response.data.user);
      } catch (error) {
        setMessage('Failed to load profile.');
      }
    };
    fetchProfile();
  }, []);

  if (message) return <p>{message}</p>;
  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>Profile</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone_number}</p>
      <p>Role: {user.role}</p>
      {/* Add update form/UI if needed */}
    </div>
  );
};

export default Profile;
