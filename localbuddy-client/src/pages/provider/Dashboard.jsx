import React, { useEffect, useState } from 'react';
import { Container, Alert } from 'react-bootstrap';
import RequestTable from '../../components/RequestTable.jsx';
import { fetchProviderRequests, acceptRequest, rejectRequest } from '../../api/provider';

export default function ProviderDashboard() {
  const [requests, setRequests] = useState([]);
  const [msg, setMsg] = useState({ type: '', text: '' });

  const load = async () => {
    try {
      setRequests(await fetchProviderRequests());
    } catch (e) {
      const err = e?.response?.data?.message || 'Failed to load requests';
      setMsg({ type: 'danger', text: err });
    }
  };

  useEffect(() => { load(); }, []);

  const onAccept = async (requestId) => {
    setMsg({ type: '', text: '' });
    try {
      await acceptRequest(requestId);
      setMsg({ type: 'success', text: 'Request accepted. Payment email sent to customer.' });
      await load();
    } catch (e) {
      const err = e?.response?.data?.message || 'Accept failed';
      setMsg({ type: 'danger', text: err });
    }
  };

  const onReject = async (requestId, reason) => {
    setMsg({ type: '', text: '' });
    try {
      await rejectRequest({ requestId, reason });
      setMsg({ type: 'success', text: 'Request rejected.' });
      await load();
    } catch (e) {
      const err = e?.response?.data?.message || 'Reject failed';
      setMsg({ type: 'danger', text: err });
    }
  };

  return (
    <Container className="py-3">
      <h3 className="mb-3 themed-header">Incoming Requests</h3>
      {msg.text && <Alert variant={msg.type}>{msg.text}</Alert>}
      <RequestTable requests={requests} onAccept={onAccept} onReject={onReject} />
    </Container>
  );
}


