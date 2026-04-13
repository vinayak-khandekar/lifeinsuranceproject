import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import NomineeRegistration from './pages/NomineeRegistration';
import ClaimSubmission from './pages/ClaimSubmission';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  // Basic route protection components
  const ProtectedRoute = ({ children, requireAdmin }) => {
    if (!token) return <Navigate to="/login" />;
    if (requireAdmin && user?.role !== 'admin') return <Navigate to="/" />;
    return children;
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar user={user} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route 
              path="/nominee" 
              element={
                <ProtectedRoute>
                  <NomineeRegistration />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/claim" 
              element={
                <ProtectedRoute>
                  <ClaimSubmission />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
