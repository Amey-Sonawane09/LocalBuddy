import React, { useState } from 'react';
import { Table, Button } from 'react-bootstrap';
import ConfirmModal from './ConfirmModal.jsx';

export default function RequestTable({ requests = [], onAccept, onReject, onReport }) {
  const [reportModal, setReportModal] = useState({ show: false, request: null });
  const [rejectModal, setRejectModal] = useState({ show: false, request: null });

  const openReport = (req) => setReportModal({ show: true, request: req });
  const closeReport = () => setReportModal({ show: false, request: null });
  const confirmReport = () => {
    const req = reportModal.request;
    if (!req) return;
    const textarea = document.getElementById(`report-reason-${req.id}`);
    const reason = textarea ? textarea.value.trim() : '';
    closeReport();
    if (reason && onReport) onReport(req, reason);
  };

  const openReject = (req) => setRejectModal({ show: true, request: req });
  const closeReject = () => setRejectModal({ show: false, request: null });
  const confirmReject = () => {
    const req = rejectModal.request;
    if (!req) return;
    const textarea = document.getElementById(`reject-reason-${req.id}`);
    const reason = textarea ? textarea.value.trim() : '';
    closeReject();
    if (reason && onReject) onReject(req.id, reason);
  };

  return (
    <>
    <Table striped bordered hover responsive className="shadow-sm">
      <thead>
        <tr>
          <th>ID</th>
          <th>Service</th>
          <th>Address</th>
          <th>Request Date</th>
          <th>Response Date</th>
          <th>Status</th>
          <th>Rejection Reason</th>
          {(onAccept || onReject || onReport) && <th>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {requests.map(r => (
          <tr key={r.id}>
            <td>{r.id}</td>
            <td>{r.serviceType}</td>
            <td>{r.customerAddress}</td>
            <td>{r.requestDate?.replace('T', ' ').slice(0, 19)}</td>
            <td>{r.responseDate ? r.responseDate.replace('T', ' ').slice(0, 19) : '-'}</td>
            <td>{r.status}</td>
            <td>{r.rejectionReason || '-'}</td>
            {(onAccept || onReject || onReport) && (
              <td className="d-flex gap-2">
                {onAccept && (
                  r.status === 'PENDING' ? (
                    <Button size="sm" variant="success" onClick={() => onAccept(r.id)}>Accept</Button>
                  ) : (
                    <Button size="sm" variant={r.status === 'ACCEPTED' ? 'success' : 'secondary'} disabled>
                      {r.status === 'ACCEPTED' ? 'Accepted' : 'Rejected'}
                    </Button>
                  )
                )}
                {onReject && r.status === 'PENDING' && (
                  <Button size="sm" variant="outline-danger" onClick={() => openReject(r)}>Reject</Button>
                )}
                {onReport && (
                  r.isProviderReported ? (
                    <Button size="sm" variant="secondary" disabled>Reported</Button>
                  ) : (
                    <Button size="sm" variant="warning" onClick={() => openReport(r)}>Report</Button>
                  )
                )}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </Table>

    <ConfirmModal
      show={reportModal.show}
      onCancel={closeReport}
      onConfirm={confirmReport}
      title="Report Provider"
      confirmText="Submit"
      confirmVariant="warning"
      message={
        reportModal.request
          ? (
            <div>
              <div className="mb-2">Provide a reason for reporting provider handling request #{reportModal.request.id}.</div>
              <textarea id={`report-reason-${reportModal.request.id}`} className="form-control" rows="3" placeholder="Enter reason..." />
            </div>
          )
          : 'Provide a reason.'
      }
    />

    <ConfirmModal
      show={rejectModal.show}
      onCancel={closeReject}
      onConfirm={confirmReject}
      title="Reject Request"
      confirmText="Reject"
      confirmVariant="danger"
      message={
        rejectModal.request
          ? (
            <div>
              <div className="mb-2">Provide a reason for rejecting request #{rejectModal.request.id}.</div>
              <textarea id={`reject-reason-${rejectModal.request.id}`} className="form-control" rows="3" placeholder="Enter reason..." />
            </div>
          )
          : 'Provide a reason.'
      }
    />
    </>
  );
}


