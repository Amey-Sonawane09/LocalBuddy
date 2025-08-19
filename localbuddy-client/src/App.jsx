import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import NavigationBar from './components/NavigationBar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import NotFound from './pages/NotFound.jsx';

import CustomerDashboard from './pages/customer/Dashboard.jsx';
import CustomerRequests from './pages/customer/Requests.jsx';

import ProviderDashboard from './pages/provider/Dashboard.jsx';

import AdminDashboard from './pages/admin/Dashboard.jsx';
import AdminProviders from './pages/admin/Providers.jsx';
import AdminCustomers from './pages/admin/Customers.jsx';
import AdminProvidersVerify from './pages/admin/ProvidersVerify.jsx';
import AdminProvidersReported from './pages/admin/ProvidersReported.jsx';
import Profile from './pages/Profile.jsx';

export default function App() {
  return (
    <>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute allowedRoles={['CUSTOMER','SERVICE_PROVIDER','ADMIN']} />}>
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['CUSTOMER']} />}>
          <Route path="/customer" element={<CustomerDashboard />} />
          <Route path="/customer/requests" element={<CustomerRequests />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['SERVICE_PROVIDER']} />}>
          <Route path="/provider" element={<ProviderDashboard />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/providers" element={<AdminProviders />} />
          <Route path="/admin/providers/verify" element={<AdminProvidersVerify />} />
          <Route path="/admin/providers/reported" element={<AdminProvidersReported />} />
          <Route path="/admin/customers" element={<AdminCustomers />} />
        </Route>

        <Route path="/not-found" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/not-found" replace />} />
      </Routes>
    </>
  );
}


