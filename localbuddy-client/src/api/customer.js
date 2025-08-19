import api from './client';

export const fetchServices = () => api.get('/customer/services').then(r => r.data);

export const fetchProvidersByService = (serviceType) =>
  api.get('/customer/providers', { params: { serviceType } }).then(r => r.data);

export const createServiceRequest = ({ providerId, serviceType, customerAddress }) =>
  api.post('/customer/request', { providerId, serviceType, customerAddress }).then(r => r.data);

export const reportProvider = ({ providerId, reportReason }) =>
  api.put('/customer/report', { providerId, reportReason }).then(r => r.data);

export const fetchCustomerRequests = () =>
  api.get('/customer/requests').then(r => r.data);

export const getCustomerProfile = () =>
  api.get('/customer/profile').then(r => r.data);

export const updateCustomerProfile = (payload) =>
  api.put('/customer/profile', payload).then(r => r.data);


