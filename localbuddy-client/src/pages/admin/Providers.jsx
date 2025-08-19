import React, { useEffect, useMemo, useState } from 'react';
import { Container, Table, Button, Alert, Badge } from 'react-bootstrap';
import { fetchAllProviders, fetchReportedProviders, verifyProvider, deleteReportedProvider } from '../../api/admin';
import ConfirmModal from '../../components/ConfirmModal.jsx';

export default function AdminProviders() {
  const [allProviders, setAllProviders] = useState([]);
  const [reported, setReported] = useState([]);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const load = async () => {
    try {
      setAllProviders(await fetchAllProviders());
      setReported(await fetchReportedProviders());
    } catch {
      setMsg({ type: 'danger', text: 'Failed to load providers' });
    }
  };

  useEffect(() => { load(); }, []);

  const onVerify = async (id) => {
    setMsg({ type: '', text: '' });
    try {
      await verifyProvider(id);
      setMsg({ type: 'success', text: 'Provider verified' });
      await load();
    } catch (e) {
      const err = e?.response?.data?.message || 'Verify failed';
      setMsg({ type: 'danger', text: err });
    }
  };

  const onDelete = async (id) => {
    setConfirmDeleteId(id);
  };

  const confirmDelete = async () => {
    const id = confirmDeleteId;
    setConfirmDeleteId(null);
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

  const renderTable = (list, allowVerify, allowDelete) => (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Email</th><th>Service</th><th>Location</th><th>Amount</th><th>Verified</th><th>Reported</th><th>Reports</th>
          {(allowVerify || allowDelete) && <th>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {list.map(p => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.name}</td>
            <td>{p.email}</td>
            <td>{p.serviceType}</td>
            <td>{p.serviceableLocation || '-'}</td>
            <td>{p.serviceAmount ?? '-'}</td>
            <td>
              {p.isVerified ? (
                <Badge bg="success">Verified</Badge>
              ) : (
                <Badge bg="secondary">Unverified</Badge>
              )}
            </td>
            <td>{p.isReported ? 'Yes' : 'No'}</td>
            <td>{p.reportCount ?? 0}</td>
            {(allowVerify || allowDelete) && (
              <td className="d-flex gap-2">
                {allowVerify && !p.isVerified ? (
                  <Button size="sm" onClick={() => onVerify(p.id)}>Verify</Button>
                ) : allowVerify ? (
                  <Button size="sm" variant="success" disabled>Verified</Button>
                ) : null}
                {allowDelete && p.isReported && <Button size="sm" variant="danger" onClick={() => onDelete(p.id)}>Delete</Button>}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </Table>
  );

  return (
    <Container className="py-3">
      <h3 className="mb-3 themed-header">Providers</h3>
      {msg.text && <Alert variant={msg.type}>{msg.text}</Alert>}
      {renderTable(allProviders, true, false)}
      <h4 className="mt-4 themed-header">Reported Providers</h4>
      {renderTable(reported, false, true)}

      <ConfirmModal
        show={!!confirmDeleteId}
        onCancel={() => setConfirmDeleteId(null)}
        onConfirm={confirmDelete}
        title="Delete Reported Provider"
        message="Are you sure you want to permanently delete this reported provider?"
        confirmVariant="danger"
        confirmText="Yes, delete"
        cancelText="No"
      />
    </Container>
  );
}


