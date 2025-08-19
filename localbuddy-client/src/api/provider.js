import api from './client';

export const fetchProviderRequests = () =>
  api.get('/provider/requests').then(r => r.data);

export const acceptRequest = (requestId) =>
  api.put('/provider/requests/accept', { requestId }).then(r => r.data);

export const rejectRequest = ({ requestId, reason }) =>
  api.put('/provider/requests/reject', { requestId, reason }).then(r => r.data);

export const getProviderProfile = () =>
  api.get('/provider/profile').then(r => r.data);

export const updateProviderProfile = (payload) =>
  api.put('/provider/profile', payload).then(r => r.data);


