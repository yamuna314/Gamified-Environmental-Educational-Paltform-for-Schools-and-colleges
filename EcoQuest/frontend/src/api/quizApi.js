import api from './axiosConfig';

export const getPublishedQuizzes = () => api.get('/quizzes');
export const getQuizById = (id) => api.get(`/quizzes/${id}`);
export const submitQuiz = (id, answers) => api.post(`/student/quizzes/${id}/submit`, { answers });
export const getMyAttempts = () => api.get('/student/quizzes/attempts');

export const getTeacherQuizzes = () => api.get('/teacher/quizzes');
export const createQuiz = (payload) => api.post('/teacher/quizzes', payload);
export const updateQuiz = (id, payload) => api.put(`/teacher/quizzes/${id}`, payload);
export const deleteQuiz = (id) => api.delete(`/teacher/quizzes/${id}`);
