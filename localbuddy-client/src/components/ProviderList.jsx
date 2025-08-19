import React, { useState } from 'react';
import { Card, Button, Row, Col, Form, InputGroup } from 'react-bootstrap';

export default function ProviderList({ providers = [], selectedServiceType, onRequest }) {
  const [addressById, setAddressById] = useState({});

  const setAddr = (id, value) => {
    setAddressById(prev => ({ ...prev, [id]: value }));
  };

  return (
    <Row xs={1} md={2} lg={3} className="g-3 mt-2">
      {providers.map(p => (
        <Col key={p.id}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <Card.Title className="themed-card-title">{p.name}</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">{p.email}</Card.Subtitle>
              <Card.Text>
                <div><strong>Service:</strong> {p.serviceType}</div>
                <div><strong>Location:</strong> {p.serviceableLocation || '-'}</div>
                <div><strong>Standard Service Charges:</strong> ₹{p.serviceAmount ?? '-'}</div>
                <div><strong>Reported:</strong> {p.isReported ? 'Yes' : 'No'}</div>
              </Card.Text>
              <InputGroup className="mb-2">
                <Form.Control
                  placeholder="Your address"
                  value={addressById[p.id] || ''}
                  onChange={(e) => setAddr(p.id, e.target.value)}
                />
              </InputGroup>
              <Button
                variant="success"
                disabled={p.isReported || !(addressById[p.id] || '').trim()}
                onClick={() => onRequest({
                  providerId: p.id,
                  serviceType: selectedServiceType || p.serviceType,
                  customerAddress: (addressById[p.id] || '').trim()
                })}
              >
                Request Service
              </Button>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}


