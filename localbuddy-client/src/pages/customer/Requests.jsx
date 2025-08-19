import React, { useEffect, useState } from 'react';
import { Container, Alert } from 'react-bootstrap';
import RequestTable from '../../components/RequestTable.jsx';
import { fetchCustomerRequests, reportProvider } from '../../api/customer';

export default function CustomerRequests() {
  const [requests, setRequests] = useState([]);
  const [msg, setMsg] = useState({ type: '', text: '' });

  const load = async () => {
    try {
      setRequests(await fetchCustomerRequests());
    } catch {
      setMsg({ type: 'danger', text: 'Failed to load requests' });
    }
  };

  useEffect(() => { load(); }, []);

  const onReport = async (req, reason) => {
    setMsg({ type: '', text: '' });
    try {
      await reportProvider({ providerId: req.providerId, reportReason: reason });
      setMsg({ type: 'success', text: 'Report submitted' });
      await load();
    } catch (e) {
      const err = e?.response?.data?.error || e?.response?.data?.message || 'Report failed';
      setMsg({ type: 'danger', text: err });
    }
  };

  return (
    <Container className="py-3">
      <h3 className="mb-3 themed-header">My Requests</h3>
      {msg.text && <Alert variant={msg.type}>{msg.text}</Alert>}
      <RequestTable requests={requests} onReport={onReport} />
    </Container>
  );
}


