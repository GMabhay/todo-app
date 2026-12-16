import { apiWrapper } from './apiWrapper';

export const todoService = {
  getAll: (params) => apiWrapper.get('/todos', { params }),
  create: (payload) => apiWrapper.post('/todos', payload),
  update: (id, payload) => apiWrapper.patch(`/todos/${id}`, payload),
  remove: (id) => apiWrapper.delete(`/todos/${id}`),
};