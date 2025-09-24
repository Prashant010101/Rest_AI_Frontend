import React, { useEffect, useState } from "react"
import api from '../../api'
import { jwtDecode } from "jwt-decode";
import UserForm from '../../components/UserForm';

const ProfileUpdate = () => {
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState('')

  useEffect(() => {
    const token = localStorage.getItem("token");
    if(token){
      api.get('/profile', { headers: { Authorization: `Bearer ${token}` } })
      .then(res=> setUser(res.data))
      .catch(() => setMessage('Failed to load profile'));
    }
  }, []);

  const handleSave = async (formData) => {
    try{
      const token = localStorage.getItem("token");
      if (!token || !user) return
      await api.put(`/users/${user.id}`, { user: formData}, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setMessage('Profile updated succefully!');
    }
    catch(error) {
      setMessage("update failed ", error)
    }
  }

  const handleCancel = () => {
    if (user) setUser({ ...user }); // reset changes
  };
  
  if(!user) return <p>Loading Profile...</p>;

  return(
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Update Profile</h2>
      {message && <p className="mb-4 text-center text-amber-700">{message}</p>}
      <UserForm userToEdit={user} onSave={handleSave} onCancel={handleCancel} />
    </div>
  )
}

export default ProfileUpdate;
