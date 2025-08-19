import React, { useEffect, useState } from 'react';
import { Container, Form, Alert, Spinner } from 'react-bootstrap';
import ServiceList from '../../components/ServiceList.jsx';
import ProviderList from '../../components/ProviderList.jsx';
import ConfirmModal from '../../components/ConfirmModal.jsx';
import { fetchServices, fetchProvidersByService, createServiceRequest } from '../../api/customer';

export default function CustomerDashboard() {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState('');
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [confirmReq, setConfirmReq] = useState({ show: false, payload: null, providerName: '' });

  useEffect(() => {
    fetchServices().then(setServices).catch(() => setMsg({ type: 'danger', text: 'Failed to load services' }));
  }, []);

  const onSelectService = async (serviceType) => {
    setSelectedService(serviceType);
    setLoading(true);
    setMsg({ type: '', text: '' });
    try {
      const data = await fetchProvidersByService(serviceType);
      setProviders(data);
    } catch {
      setMsg({ type: 'danger', text: 'Failed to load providers' });
    } finally {
      setLoading(false);
    }
  };

  const onRequest = (payload) => {
    const p = providers.find(x => x.id === payload.providerId);
    setConfirmReq({ show: true, payload, providerName: p?.name || '' });
  };

  const confirmRequest = async () => {
    const payload = confirmReq.payload;
    setConfirmReq({ show: false, payload: null, providerName: '' });
    if (!payload) return;
    setMsg({ type: '', text: '' });
    try {
      await createServiceRequest(payload);
      setMsg({ type: 'success', text: 'Request created successfully' });
    } catch (e) {
      const err = e?.response?.data?.error || e?.response?.data?.message || 'Failed to create request';
      setMsg({ type: 'danger', text: err });
    }
  };

  return (
    <Container className="py-3">
      <h3 className="mb-3 themed-header">Find Services</h3>
      {msg.text && <Alert variant={msg.type}>{msg.text}</Alert>}
      <Form.Group className="mb-3">
        <Form.Label>Select a service</Form.Label>
        <Form.Select value={selectedService} onChange={(e) => onSelectService(e.target.value)}>
          <option value="">-- choose --</option>
          {services.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
        </Form.Select>
      </Form.Group>

      {!selectedService && <ServiceList services={services} onSelect={onSelectService} />}
      {selectedService && (
        <>
          {loading ? <Spinner animation="border" /> : <ProviderList providers={providers} selectedServiceType={selectedService} onRequest={onRequest} />}
        </>
      )}

      <ConfirmModal
        show={confirmReq.show}
        onCancel={() => setConfirmReq({ show: false, payload: null, providerName: '' })}
        onConfirm={confirmRequest}
        title="Send Service Request"
        message={`Send request to ${confirmReq.providerName} with address ${confirmReq.payload?.customerAddress || ''}?`}
        confirmVariant="primary"
        confirmText="Send"
        cancelText="Cancel"
      />
    </Container>
  );
}


