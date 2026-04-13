import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, FileText, Activity } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/admin';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ userCount: 0, nomineeCount: 0, claimCount: 0 });
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      const statsRes = await axios.get(`${API_URL}/dashboard`, config);
      setStats(statsRes.data);

      const claimsRes = await axios.get(`${API_URL}/claims`, config);
      setClaims(claimsRes.data);
      
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem('token');
      const remark = prompt(`Are you sure you want to ${status} this claim? Enter admin remarks:`, 'Checked and verified.');
      
      if (remark === null) return; // Cancelled
      
      await axios.put(`${API_URL}/claim/${id}`, { status, adminRemarks: remark }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      fetchData(); // Refresh data
    } catch (err) {
      alert('Failed to update status');
    }
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '3rem' }}>Loading dashboard securely...</div>;

  return (
    <div className="fade-in">
      <h2>Admin Control Panel</h2>
      
      <div className="dashboard-grid">
        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Users color="#3b82f6" /> <h3>Total Users</h3>
          </div>
          <div className="value">{stats.userCount}</div>
        </div>
        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Activity color="#10b981" /> <h3>Registered Nominees</h3>
          </div>
          <div className="value">{stats.nomineeCount}</div>
        </div>
        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <FileText color="#f59e0b" /> <h3>Total Claims</h3>
          </div>
          <div className="value">{stats.claimCount}</div>
        </div>
      </div>

      <h3 style={{ marginTop: '3rem', marginBottom: '1.5rem' }}>Recent Claims Submission</h3>
      
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Policyholder</th>
              <th>Nominee</th>
              <th>Date of Demise</th>
              <th>Status</th>
              <th>Docs</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {claims.map((claim) => (
              <tr key={claim._id}>
                <td>{claim.user?.name || 'N/A'}</td>
                <td>{claim.nominee?.name || 'N/A'} ({claim.nominee?.relation})</td>
                <td>{new Date(claim.dateOfDeath).toLocaleDateString()}</td>
                <td>
                  <span className={`badge ${claim.status}`}>{claim.status}</span>
                </td>
                <td>
                  <a href={`http://localhost:5000/${claim.documents.deathCertificate}`} target="_blank" rel="noreferrer" style={{ fontSize: '0.85rem' }}>View Cert</a>
                </td>
                <td>
                  {claim.status === 'pending' && (
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-accent" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                              onClick={() => updateStatus(claim._id, 'approved')}>
                        Approve
                      </button>
                      <button className="btn btn-danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                              onClick={() => updateStatus(claim._id, 'rejected')}>
                        Reject
                      </button>
                    </div>
                  )}
                  {claim.adminRemarks && (
                    <p style={{ margin: '0.5rem 0 0', fontSize: '0.8rem' }}>Note: {claim.adminRemarks}</p>
                  )}
                </td>
              </tr>
            ))}
            {claims.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No claims submitted yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
