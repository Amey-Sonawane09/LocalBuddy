import React, { useEffect, useState } from 'react';
import { Container, Table, Button, Alert, Badge } from 'react-bootstrap';
import { fetchReportedProviders, deleteReportedProvider } from '../../api/admin';
import ConfirmModal from '../../components/ConfirmModal.jsx';

export default function AdminProvidersReported() {
  const [reported, setReported] = useState([]);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [confirmId, setConfirmId] = useState(null);

  const load = async () => {
    try {
      setReported(await fetchReportedProviders());
    } catch {
      setMsg({ type: 'danger', text: 'Failed to load reported providers' });
    }
  };

  useEffect(() => { load(); }, []);

  const onDelete = async () => {
    const id = confirmId; setConfirmId(null);
    if (!id) return;
    setMsg({ type: '', text: '' });
    try {
      await deleteReportedProvider(id);
      setMsg({ type: 'success', text: 'Provider deleted' });
      await load();
    } catch (e) {
      const err = e?.response?.data?.error || e?.response?.data?.message || 'Delete failed';
      setMsg({ type: 'danger', text: err });
    }
  };

  return (
    <Container className="py-3">
      <h3 className="mb-3 themed-header">Reported Providers</h3>
      {msg.text && <Alert variant={msg.type}>{msg.text}</Alert>}
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Service</th><th>Location</th><th>Amount</th><th>Status</th><th>Reported</th><th>Reports</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reported.map(p => (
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
              <td>
                <Button size="sm" variant="danger" onClick={() => setConfirmId(p.id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <ConfirmModal
        show={!!confirmId}
        onCancel={() => setConfirmId(null)}
        onConfirm={onDelete}
        title="Delete Reported Provider"
        message="Are you sure you want to permanently delete this reported provider?"
        confirmVariant="danger"
        confirmText="Yes, delete"
        cancelText="No"
      />
    </Container>
  );
}


