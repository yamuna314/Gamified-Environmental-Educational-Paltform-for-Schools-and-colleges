import api from './axiosConfig';

export const getDashboardStats = () => api.get('/admin/dashboard-stats');
export const getAllUsers = () => api.get('/admin/users');
export const getUsersByRole = (role) => api.get(`/admin/users/role/${role}`);
export const deactivateUser = (id) => api.patch(`/admin/users/${id}/deactivate`);
export const activateUser = (id) => api.patch(`/admin/users/${id}/activate`);
export const deleteUser = (id) => api.delete(`/admin/users/${id}`);
