import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import ConfirmModal from './ConfirmModal.jsx';

export default function NavigationBar() {
  const auth = useAuth();
  const navigate = useNavigate();
  const loggedIn = !!auth.token;

  const [showLogout, setShowLogout] = React.useState(false);
  const doLogout = () => setShowLogout(true);
  const confirmLogout = () => { setShowLogout(false); auth.logout(); navigate('/login'); };

  return (
    <Navbar expand="lg" className="mb-3 border-bottom">
      <Container>
        <Navbar.Brand as={Link} to="/" className="themed-header">LocalBuddy</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto">
            {!loggedIn && (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            )}
            {auth.role === 'CUSTOMER' && (
              <>
                <Nav.Link as={Link} to="/customer">Find Services</Nav.Link>
                <Nav.Link as={Link} to="/customer/requests">My Requests</Nav.Link>
              </>
            )}
            {auth.role === 'SERVICE_PROVIDER' && (
              <Nav.Link as={Link} to="/provider">Requests</Nav.Link>
            )}
            {auth.role === 'ADMIN' && (
              <>
                <Nav.Link as={Link} to="/admin">Dashboard</Nav.Link>
                <Nav.Link as={Link} to="/admin/providers">Providers (All)</Nav.Link>
                <Nav.Link as={Link} to="/admin/providers/verify">Verify</Nav.Link>
                <Nav.Link as={Link} to="/admin/providers/reported">Reported</Nav.Link>
                <Nav.Link as={Link} to="/admin/customers">Customers</Nav.Link>
              </>
            )}
          </Nav>
          {loggedIn && (
            <div className="d-flex align-items-center gap-3">
              <Button size="sm" variant="outline-primary" as={Link} to="/profile">{auth.email}</Button>
              <Button variant="outline-dark" size="sm" onClick={doLogout}>Logout</Button>
            </div>
          )}
        </Navbar.Collapse>
      </Container>
      <ConfirmModal
        show={showLogout}
        onCancel={() => setShowLogout(false)}
        onConfirm={confirmLogout}
        title="Logout"
        message="Are you sure you want to log out?"
        confirmVariant="primary"
        confirmText="Logout"
        cancelText="Cancel"
      />
    </Navbar>
  );
}


