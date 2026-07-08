import api from './axiosConfig';

export const registerUser = (payload) => api.post('/auth/register', payload);
export const loginUser = (payload) => api.post('/auth/login', payload);
export const getMyProfile = () => api.get('/users/me');
export const updateMyProfile = (payload) => api.put('/users/me', payload);
