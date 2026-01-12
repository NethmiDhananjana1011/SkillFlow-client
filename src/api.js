import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const fetchSessions = () => API.get('/sessions');
export const createSession = (newSession) => API.post('/sessions', newSession);