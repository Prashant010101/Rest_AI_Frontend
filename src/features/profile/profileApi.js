import api from '../../api';

export const getProfile = async (token) => {
  return api.get('/profile', {
    headers: {Authorization: `Bearer ${token}`}
  })
}

export const updateProfile = async (token,userId, data) => {
  return api.put(`/users/${userId}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  })
}