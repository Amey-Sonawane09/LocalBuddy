import React, { useEffect, useState } from 'react';
import { Container, Card, Row, Col, Button, Form } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext.jsx';
import { getCustomerProfile, updateCustomerProfile } from '../api/customer';
import { getProviderProfile, updateProviderProfile } from '../api/provider';
import { getAdminProfile, updateAdminProfile } from '../api/admin';
import AlertModal from '../components/AlertModal.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';

export default function Profile() {
  const { role } = useAuth();
  const [profile, setProfile] = useState(null);
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({ name: '', email: '' });
  const [err, setErr] = useState('');
  const [showErr, setShowErr] = useState(false);
  const [success, setSuccess] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const load = async () => {
    try {
      let data;
      if (role === 'CUSTOMER') data = await getCustomerProfile();
      else if (role === 'SERVICE_PROVIDER') data = await getProviderProfile();
      else if (role === 'ADMIN') data = await getAdminProfile();
      setProfile(data);
      setForm({ name: data.name || '', email: data.email || '' });
    } catch (e) {
      const msg = e?.response?.data?.error || e?.response?.data?.message || 'Failed to load profile';
      setErr(msg); setShowErr(true);
    }
  };

  useEffect(() => { load(); }, [role]);

  const save = async () => {
    setShowConfirm(false);
    try {
      let updated;
      if (role === 'CUSTOMER') updated = await updateCustomerProfile({ ...profile, ...form });
      else if (role === 'SERVICE_PROVIDER') updated = await updateProviderProfile({ ...profile, ...form });
      else if (role === 'ADMIN') updated = await updateAdminProfile({ ...profile, ...form });
      setProfile(updated);
      setEdit(false);
      setSuccess('Profile updated successfully');
      setShowSuccess(true);
    } catch (e) {
      const msg = e?.response?.data?.error || e?.response?.data?.message || 'Failed to update profile';
      setErr(msg); setShowErr(true);
    }
  };

  const askSave = (e) => { e.preventDefault(); setShowConfirm(true); };

  return (
    <Container className="py-4">
      <Card className="p-4 shadow-sm mx-auto" style={{ maxWidth: 720 }}>
        <h3 className="mb-3 themed-header">My Profile</h3>
        {!profile ? (
          <div>Loading...</div>
        ) : (
          <Form onSubmit={askSave}>
            <Row>
              <Col md={6} className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control value={edit ? form.name : profile.name} onChange={(e) => setForm({ ...form, name: e.target.value })} readOnly={!edit} />
              </Col>
              <Col md={6} className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" value={edit ? form.email : profile.email} onChange={(e) => setForm({ ...form, email: e.target.value })} readOnly={!edit} />
              </Col>
            </Row>

            {role === 'SERVICE_PROVIDER' && (
              <>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Label>Service Type</Form.Label>
                    <Form.Control value={edit ? (form.serviceType ?? profile.serviceType ?? '') : (profile.serviceType ?? '')} onChange={(e) => setForm({ ...form, serviceType: e.target.value })} readOnly={!edit} />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Label>Serviceable Location</Form.Label>
                    <Form.Control value={edit ? (form.serviceableLocation ?? profile.serviceableLocation ?? '') : (profile.serviceableLocation ?? '')} onChange={(e) => setForm({ ...form, serviceableLocation: e.target.value })} readOnly={!edit} />
                  </Col>
                </Row>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Label>Service Amount (₹)</Form.Label>
                    <Form.Control type="number" min="0" step="1" value={edit ? (form.serviceAmount ?? profile.serviceAmount ?? '') : (profile.serviceAmount ?? '')} onChange={(e) => setForm({ ...form, serviceAmount: e.target.value ? Number(e.target.value) : null })} readOnly={!edit} />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Label>Status</Form.Label>
                    <Form.Control value={(profile.isVerified ? 'Verified' : 'Unverified') + (profile.isReported ? ' (Reported)' : '')} readOnly />
                  </Col>
                </Row>
              </>
            )}

            <Row>
              <Col md={6} className="mb-3">
                <Form.Label>Role</Form.Label>
                <Form.Control value={profile.role} readOnly />
              </Col>
              <Col md={6} className="mb-3">
                <Form.Label>Created At</Form.Label>
                <Form.Control value={profile.createdAt} readOnly />
              </Col>
            </Row>

            <div className="d-flex gap-2">
              {!edit ? (
                <Button type="button" variant="primary" onClick={() => setEdit(true)}>Edit details</Button>
              ) : (
                <>
                  <Button type="submit" variant="primary">Save</Button>
                  <Button type="button" variant="secondary"
                    onClick={() => {
                      setEdit(false);
                      setForm({ name: profile.name, 
                                email: profile.email,
                                serviceType: profile.serviceType,
                                serviceableLocation: profile.serviceableLocation,
                                serviceAmount: profile.serviceAmount,});
                      }}
                  >
                  Cancel
                  </Button>
                </>
              )}
            </div>
          </Form>
        )}
      </Card>

      <AlertModal show={showErr} onHide={() => setShowErr(false)} title="Error" message={err} variant="danger" />
      <AlertModal show={showSuccess} onHide={() => setShowSuccess(false)} title="Success" message={success} variant="success" />
      <ConfirmModal show={showConfirm} onCancel={() => setShowConfirm(false)} onConfirm={save} title="Save Changes" message="Save profile changes?" confirmText="Save" confirmVariant="primary" />
    </Container>
  );
}


