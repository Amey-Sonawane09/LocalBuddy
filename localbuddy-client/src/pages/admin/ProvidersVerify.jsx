import React, { useEffect, useState } from 'react';
import { Container, Table, Button, Alert, Badge } from 'react-bootstrap';
import { fetchAllProviders, verifyProvider } from '../../api/admin';
import ConfirmModal from '../../components/ConfirmModal.jsx';

export default function AdminProvidersVerify() {
  const [providers, setProviders] = useState([]);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [confirmId, setConfirmId] = useState(null);
  const [confirmName, setConfirmName] = useState('');

  const load = async () => {
    try {
      setProviders(await fetchAllProviders());
    } catch {
      setMsg({ type: 'danger', text: 'Failed to load providers' });
    }
  };

  useEffect(() => { load(); }, []);

  const askVerify = (p) => { setConfirmId(p.id); setConfirmName(p.name); };
  const onVerify = async () => {
    const id = confirmId; setConfirmId(null);
    if (!id) return;
    setMsg({ type: '', text: '' });
    try {
      await verifyProvider(id);
      setMsg({ type: 'success', text: 'Provider verified' });
      await load();
    } catch (e) {
      const err = e?.response?.data?.error || e?.response?.data?.message || 'Verify failed';
      setMsg({ type: 'danger', text: err });
    }
  };

  return (
    <Container className="py-3">
      <h3 className="mb-3 themed-header">Verify Providers</h3>
      {msg.text && <Alert variant={msg.type}>{msg.text}</Alert>}
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Service</th><th>Location</th><th>Amount</th><th>Status</th><th>Reported</th><th>Reports</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {providers.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.email}</td>
              <td>{p.serviceType}</td>
              <td>{p.serviceableLocation || '-'}</td>
              <td>{p.serviceAmount ?? '-'}</td>
              <td>{p.isVerified ? <Badge bg="success">Verified</Badge> : <Badge bg="secondary">Unverified</Badge>}</td>
              <td>{p.isReported ? 'Yes' : 'No'}</td>
              <td>{p.reportCount ?? 0}</td>
              <td className="d-flex gap-2">
                {!p.isVerified ? (
                  <Button size="sm" onClick={() => askVerify(p)}>Verify</Button>
                ) : (
                  <Button size="sm" variant="success" disabled>Verified</Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <ConfirmModal
        show={!!confirmId}
        onCancel={() => setConfirmId(null)}
        onConfirm={onVerify}
        title="Verify Provider"
        message={`Verify provider ${confirmName}?`}
        confirmVariant="primary"
        confirmText="Verify"
        cancelText="Cancel"
      />
    </Container>
  );
}


