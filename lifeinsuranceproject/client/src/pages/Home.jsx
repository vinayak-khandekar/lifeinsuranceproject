import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, HeartPulse, FileText, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="fade-in">
      <div style={{ textAlign: 'center', padding: '4rem 0', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '3rem', background: 'linear-gradient(to right, #3b82f6, #10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Secure Life Insurance Claim System
        </h1>
        <p style={{ fontSize: '1.2rem', margin: '1.5rem 0 2.5rem' }}>
          Experience the future of life insurance with our advanced biometric verification, robust security, and seamless claim processing exactly when you need it.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/register" className="btn btn-primary" style={{ width: 'auto', padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Get Started <ArrowRight size={20} />
          </Link>
          <Link to="/login" className="btn btn-secondary" style={{ width: 'auto', padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Login
          </Link>
        </div>
      </div>

      <div className="dashboard-grid" style={{ marginTop: '3rem' }}>
        <div className="stat-card" style={{ alignItems: 'center', textAlign: 'center' }}>
          <ShieldCheck size={48} color="#3b82f6" style={{ marginBottom: '1rem' }} />
          <h3>Bank-Grade Security</h3>
          <p style={{ margin: 0, fontSize: '0.9rem' }}>Multi-factor authentication and biometric face recognition ensure your policy is safe.</p>
        </div>
        <div className="stat-card" style={{ alignItems: 'center', textAlign: 'center' }}>
          <HeartPulse size={48} color="#10b981" style={{ marginBottom: '1rem' }} />
          <h3>Easy Nominee Linking</h3>
          <p style={{ margin: 0, fontSize: '0.9rem' }}>Securely link and verify your loved ones so they stand protected without hassle.</p>
        </div>
        <div className="stat-card" style={{ alignItems: 'center', textAlign: 'center' }}>
          <FileText size={48} color="#f59e0b" style={{ marginBottom: '1rem' }} />
          <h3>Fast Claim Processing</h3>
          <p style={{ margin: 0, fontSize: '0.9rem' }}>Upload documents instantly and track the claim status via our smart dashboard.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
