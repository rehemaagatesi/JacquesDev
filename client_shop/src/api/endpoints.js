import api from './client';

// Auth API calls
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile')
};

// Product API calls
export const productAPI = {
  getAll: () => api.get('/products'),
  getOne: (id) => api.get(`/products/${id}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`)
};

// Stock In API calls
export const stockInAPI = {
  getAll: (startDate, endDate) => 
    api.get('/stock/in', { params: { startDate, endDate } }),
  getOne: (id) => api.get(`/stock/in/${id}`),
  create: (data) => api.post('/stock/in', data),
  update: (id, data) => api.put(`/stock/in/${id}`, data),
  delete: (id) => api.delete(`/stock/in/${id}`)
};

// Stock Out API calls
export const stockOutAPI = {
  getAll: (startDate, endDate) => 
    api.get('/stock/out', { params: { startDate, endDate } }),
  getOne: (id) => api.get(`/stock/out/${id}`),
  create: (data) => api.post('/stock/out', data),
  update: (id, data) => api.put(`/stock/out/${id}`, data),
  delete: (id) => api.delete(`/stock/out/${id}`)
};

// Report API calls
export const reportAPI = {
  getStockReport: (productCode, startDate, endDate) =>
    api.get('/stock/report/stock', { 
      params: { productCode, startDate, endDate } 
    }),
  getDailyWeeklyReport: (type, startDate, endDate) =>
    api.get('/stock/report/daily-weekly', { 
      params: { type, startDate, endDate } 
    })
};
