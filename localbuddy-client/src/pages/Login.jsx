import React, { useState } from 'react';
import { Container, Card, Form, Button } from 'react-bootstrap';
import { login, getAuthState } from '../api/auth';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import AlertModal from '../components/AlertModal.jsx';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [showErr, setShowErr] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useAuth();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      await login(form);
      const { token, role, email } = getAuthState();
      auth.setAuthState({ token, role, email });
      if (role === 'CUSTOMER') navigate('/customer');
      else if (role === 'SERVICE_PROVIDER') navigate('/provider');
      else if (role === 'ADMIN') navigate('/admin');
      else navigate(location.state?.from?.pathname || '/');
    } catch (e2) {
      const msg = e2?.response?.data?.error || e2?.response?.data?.message || 'Invalid credentials';
      setErr(msg);
      setShowErr(true);
    }
  };

  return (
    <Container className="py-4">
      <Card className="p-4 mx-auto shadow-sm" style={{ maxWidth: 420 }}>
        <h3 className="mb-3 themed-header">Login</h3>
        <AlertModal show={showErr} onHide={() => setShowErr(false)} title="Login Error" message={err} variant="danger" />
        <Form onSubmit={onSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          </Form.Group>
          <Button type="submit" className="w-100">Login</Button>
        </Form>
      </Card>
    </Container>
  );
}


