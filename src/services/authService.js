import api from './api';

export const authService = {
  
  login: async (email, password) => {
    const response = await api.post('/login', { email, password });
    console.log(response,'response');
    
    return response.data;
  },
    register: async (userData) => {
    const response = await api.post('/register', userData);
    return response.data;
  },
};