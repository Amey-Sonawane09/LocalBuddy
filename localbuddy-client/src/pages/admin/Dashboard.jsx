import React from 'react';
import { Container, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  return (
    <Container className="py-4">
      <Card className="p-4 shadow-sm">
        <h3 className="mb-3 themed-header">Admin Dashboard</h3>
        <p><Link to="/admin/providers">Manage Providers</Link></p>
        <p><Link to="/admin/customers">View Customers</Link></p>
      </Card>
    </Container>
  );
}


