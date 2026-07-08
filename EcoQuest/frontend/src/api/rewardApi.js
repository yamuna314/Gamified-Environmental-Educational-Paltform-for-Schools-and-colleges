import api from './axiosConfig';

export const getAvailableRewards = () => api.get('/rewards');
export const redeemReward = (id) => api.post(`/student/rewards/${id}/redeem`);
export const getMyRedemptions = () => api.get('/student/rewards/my-redemptions');

export const createReward = (payload) => api.post('/admin/rewards', payload);
export const updateReward = (id, payload) => api.put(`/admin/rewards/${id}`, payload);
export const deleteReward = (id) => api.delete(`/admin/rewards/${id}`);
