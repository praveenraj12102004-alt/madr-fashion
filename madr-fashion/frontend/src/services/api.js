import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api';

const api = axios.create({ baseURL: BASE_URL });

export const productService = {
  getAll: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  getNewArrivals: () => api.get('/products/new-arrivals'),
  getBestSellers: () => api.get('/products/best-sellers'),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
};

export const contactService = {
  submit: (data) => api.post('/contacts', data),
  getAll: () => api.get('/contacts'),
  exportExcel: () => api.get('/contacts/export-excel', { responseType: 'blob' }),
};

export const customOrderService = {
  create: (data) => api.post('/custom-orders', data),
};

export default api;
