import api from './api';

// Auth APIs
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);
export const getCurrentUser = () => api.get('/auth/me');

// Snippet APIs
export const createSnippet = (data) => api.post('/snippets', data);
export const getAllSnippets = (params) => api.get('/snippets', { params });
export const getSnippetsByCategory = (category) => api.get(`/snippets/category/${category}`);
export const searchSnippets = (query) => api.get('/snippets/search', { params: { q: query } });
export const deleteSnippet = (id) => api.delete(`/snippets/${id}`);
export const toggleFavorite = (id) => api.patch(`/snippets/${id}/favorite`);
export const getFavoriteSnippets = () => api.get('/snippets/favorites');
