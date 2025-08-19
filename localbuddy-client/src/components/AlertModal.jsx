import React from 'react';
import { Modal, Button } from 'react-bootstrap';

export default function AlertModal({ show, onHide, title, message, variant = 'info', confirmText = 'OK' }) {
  const headerClass = variant === 'danger' ? 'text-danger' : variant === 'success' ? 'text-success' : 'themed-header';
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title className={headerClass}>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div>{message}</div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant={variant === 'danger' ? 'outline-danger' : variant === 'success' ? 'success' : 'primary'} onClick={onHide}>
          {confirmText}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}


