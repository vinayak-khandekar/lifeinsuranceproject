import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, LogOut, User as UserIcon } from 'lucide-react';

const Navbar = ({ user }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <Shield className="text-primary" size={28} color="#3b82f6" />
        <span>SecureClaim</span>
      </Link>
      
      <div className="nav-links">
        {user ? (
          <>
            <span className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <UserIcon size={18} /> {user.name} ({user.role})
            </span>
            {user.role === 'admin' ? (
              <Link to="/admin" className="nav-link">Dashboard</Link>
            ) : (
              <>
                <Link to="/nominee" className="nav-link">Nominee</Link>
                <Link to="/claim" className="nav-link">Submit Claim</Link>
              </>
            )}
            <button onClick={handleLogout} className="nav-btn logout">
              <LogOut size={16} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link" style={{ color: '#3b82f6', fontWeight: 600 }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
