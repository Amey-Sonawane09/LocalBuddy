import React, { useState } from 'react';
import { Container, Card, Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { register as doRegister } from '../api/auth';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import AlertModal from '../components/AlertModal.jsx';

export default function Register() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', role: 'CUSTOMER',
    serviceType: '', serviceableLocation: '', serviceAmount: ''
  });
  const [err, setErr] = useState('');
  const [showErr, setShowErr] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();
  const auth = useAuth();

  const showProviderFields = form.role === 'SERVICE_PROVIDER';

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role
      };
      if (showProviderFields) {
        payload.serviceType = form.serviceType;
        payload.serviceableLocation = form.serviceableLocation;
        payload.serviceAmount = form.serviceAmount ? Number(form.serviceAmount) : null;
      }
      await doRegister(payload);
      // Do NOT auto-login. Redirect to login after success modal.
      setSuccessMsg('Registration successful. Please log in.');
      setShowSuccess(true);
    } catch (e2) {
      const msg = e2?.response?.data?.error || e2?.response?.data?.message || 'Registration failed';
      setErr(msg);
      setShowErr(true);
    }
  };

  return (
    <Container className="py-4">
      <Card className="p-4 mx-auto shadow-sm" style={{ maxWidth: 640 }}>
        <h3 className="mb-3 themed-header">Register</h3>
        <AlertModal show={showErr} onHide={() => setShowErr(false)} title="Registration Error" message={err} variant="danger" />
        <AlertModal show={showSuccess} onHide={() => { setShowSuccess(false); navigate('/login'); }} title="Success" message={successMsg} variant="success" confirmText="Go to Login" />
        <Form onSubmit={onSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Role</Form.Label>
                <Form.Select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                  <option value="CUSTOMER">Customer</option>
                  <option value="SERVICE_PROVIDER">Service Provider</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          {showProviderFields && (
            <>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Service Type</Form.Label>
                    <Form.Control value={form.serviceType} onChange={(e) => setForm({ ...form, serviceType: e.target.value })} required />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Serviceable Location</Form.Label>
                    <Form.Control value={form.serviceableLocation} onChange={(e) => setForm({ ...form, serviceableLocation: e.target.value })} />
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Service Amount (₹)</Form.Label>
                    <Form.Control type="number" min="0" step="1" value={form.serviceAmount} onChange={(e) => setForm({ ...form, serviceAmount: e.target.value })} />
                  </Form.Group>
                </Col>
              </Row>
            </>
          )}

          <Button type="submit" className="w-100">Create Account</Button>
        </Form>
      </Card>
    </Container>
  );
}


