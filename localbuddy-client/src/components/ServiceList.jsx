import React from 'react';
import { Card, Button, Row, Col } from 'react-bootstrap';

export default function ServiceList({ services = [], onSelect }) {
  return (
    <Row xs={1} md={2} lg={3} className="g-3">
      {services.map(s => (
        <Col key={s.id}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <Card.Title className="themed-card-title">{s.name}</Card.Title>
              <Button variant="primary" onClick={() => onSelect(s.name)}>View Providers</Button>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}


