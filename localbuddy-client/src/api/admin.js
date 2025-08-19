import api from './client';

export const fetchAllProviders = () =>
  api.get('/admin/providers').then(r => r.data);

export const fetchReportedProviders = () =>
  api.get('/admin/reported').then(r => r.data);

export const verifyProvider = (id) =>
  api.put(`/admin/providers/${id}/verify`).then(r => r.data);

export const deleteReportedProvider = (id) =>
  api.delete(`/admin/providers/${id}`).then(r => r.data);

export const fetchAllCustomers = () =>
  api.get('/admin/customers').then(r => r.data);

export const getAdminProfile = () =>
  api.get('/admin/profile').then(r => r.data);

export const updateAdminProfile = (payload) =>
  api.put('/admin/profile', payload).then(r => r.data);


