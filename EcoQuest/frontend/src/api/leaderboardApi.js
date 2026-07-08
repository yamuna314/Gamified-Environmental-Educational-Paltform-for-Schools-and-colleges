import api from './axiosConfig';

export const getGlobalLeaderboard = (limit = 50) => api.get(`/leaderboard/global?limit=${limit}`);
export const getClassLeaderboard = (limit = 50) => api.get(`/leaderboard/class?limit=${limit}`);
