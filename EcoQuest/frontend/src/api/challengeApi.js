import api from './axiosConfig';

export const getActiveChallenges = () => api.get('/challenges');
export const submitChallenge = (id, payload) => api.post(`/student/challenges/${id}/submit`, payload);
export const getMySubmissions = () => api.get('/student/challenges/my-submissions');

export const getTeacherChallenges = () => api.get('/teacher/challenges');
export const createChallenge = (payload) => api.post('/teacher/challenges', payload);
export const updateChallenge = (id, payload) => api.put(`/teacher/challenges/${id}`, payload);
export const deleteChallenge = (id) => api.delete(`/teacher/challenges/${id}`);
export const getSubmissionsForChallenge = (id) => api.get(`/teacher/challenges/${id}/submissions`);
export const getPendingSubmissions = () => api.get('/teacher/challenges/submissions/pending');
export const reviewSubmission = (id, payload) => api.patch(`/teacher/challenges/submissions/${id}/review`, payload);
