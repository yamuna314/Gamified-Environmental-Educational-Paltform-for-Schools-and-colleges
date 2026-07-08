import api from './axiosConfig';

export const getMyStudents = () => api.get('/teacher/students');
export const createClass = (payload) => api.post('/teacher/classes', payload);
export const getMyClasses = () => api.get('/teacher/classes');
