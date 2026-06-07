import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import CreateService from './pages/CreateService';
import EditService from './pages/EditService';
import AdminUsers from './pages/AdminUsers';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={
        <ProtectedRoute><Dashboard /></ProtectedRoute>
      } />
      <Route path="/services" element={
        <ProtectedRoute><Services /></ProtectedRoute>
      } />
      <Route path="/services/new" element={
        <ProtectedRoute roles={['admin', 'developer']}><CreateService /></ProtectedRoute>
      } />
      <Route path="/services/:id" element={
        <ProtectedRoute><ServiceDetail /></ProtectedRoute>
      } />
      <Route path="/services/:id/edit" element={
        <ProtectedRoute roles={['admin', 'developer']}><EditService /></ProtectedRoute>
      } />
      <Route path="/admin/users" element={
        <ProtectedRoute roles={['admin']}><AdminUsers /></ProtectedRoute>
      } />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
