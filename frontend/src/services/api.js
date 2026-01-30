import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

// Create axios instance
const api = axios.create({
  baseURL: API_URL
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Todo API calls
export const todoAPI = {
  getTodos: (filter) => {
    let url = '/todos';
    if (filter === 'active') url += '?completed=false';
    if (filter === 'completed') url += '?completed=true';
    return api.get(url);
  },

  getTodoById: (id) => api.get(`/todos/${id}`),

  createTodo: (todoData) => api.post('/todos', todoData),

  updateTodo: (id, todoData) => api.put(`/todos/${id}`, todoData),

  deleteTodo: (id) => api.delete(`/todos/${id}`)
};

export default api;
