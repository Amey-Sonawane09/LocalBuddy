import React from 'react';
import { Container, Card } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext.jsx';
import { Link } from 'react-router-dom';

export default function Home() {
  const { role } = useAuth();
  return (
    <Container className="py-4">
      <Card className="p-4 shadow-sm">
        <h2 className="mb-3 themed-header">Welcome to LocalBuddy</h2>
        {!role && (
          <p>
            Please <Link to="/login">Login</Link> or <Link to="/register">Register</Link> to continue.
          </p>
        )}
        {role === 'CUSTOMER' && <p>Go to your <Link to="/customer">Customer Dashboard</Link>.</p>}
        {role === 'SERVICE_PROVIDER' && <p>Go to your <Link to="/provider">Provider Dashboard</Link>.</p>}
        {role === 'ADMIN' && <p>Go to your <Link to="/admin">Admin Dashboard</Link>.</p>}
      </Card>
    </Container>
  );
}


