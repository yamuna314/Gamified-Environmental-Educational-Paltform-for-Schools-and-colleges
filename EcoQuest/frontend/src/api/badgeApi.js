import api from './axiosConfig';

export const getMyBadges = () => api.get('/badges/my-badges');
