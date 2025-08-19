import api from './client';

export const createPayment = ({ amount, currency, customerEmail }) =>
  api.post('/payment/create', null, { params: { amount, currency, customerEmail } })
     .then(r => r.data);


