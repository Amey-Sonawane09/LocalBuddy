import React, { useEffect, useState } from 'react';
import { Container, Table, Alert } from 'react-bootstrap';
import { fetchAllCustomers } from '../../api/admin';

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [msg, setMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchAllCustomers().then(setCustomers).catch(() => setMsg({ type: 'danger', text: 'Failed to load customers' }));
  }, []);

  return (
    <Container className="py-3">
      <h3 className="mb-3 themed-header">Customers</h3>
      {msg.text && <Alert variant={msg.type}>{msg.text}</Alert>}
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.role}</td>
              <td>{c.createdAt?.replace('T', ' ').slice(0,19)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}


