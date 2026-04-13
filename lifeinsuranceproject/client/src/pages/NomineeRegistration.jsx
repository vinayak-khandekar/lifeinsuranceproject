import React, { useState, useEffect } from 'react';
import axios from 'axios';
import WebcamCapture from '../components/WebcamCapture';

const API_URL = 'http://localhost:5000/api/nominee';

const NomineeRegistration = () => {
  const [nominee, setNominee] = useState(null);
  const [formData, setFormData] = useState({
    name: '', relation: '', email: '', phone: '', address: ''
  });
  const [biometric, setBiometric] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchNominee = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(API_URL, { headers: { Authorization: `Bearer ${token}` } });
        if (res.data) setNominee(res.data);
      } catch (err) {
        console.error('Failed to fetch nominee');
      }
    };
    fetchNominee();
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!biometric) {
      setError('Please capture the nominee\'s biometric photo');
      return;
    }

    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    data.append('biometricImage', biometric);

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(API_URL, data, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      });
      setSuccess('Nominee registered successfully!');
      setNominee(res.data.nominee);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register nominee');
    }
  };

  if (nominee) {
    return (
      <div className="form-container" style={{ maxWidth: '600px' }}>
        <h2>Your Linked Nominee</h2>
        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', marginTop: '1rem' }}>
          <p><strong>Name:</strong> {nominee.name}</p>
          <p><strong>Relation:</strong> {nominee.relation}</p>
          <p><strong>Email:</strong> {nominee.email}</p>
          <p><strong>Phone:</strong> {nominee.phone}</p>
          <p><strong>Address:</strong> {nominee.address}</p>
          <p><strong>Status:</strong> <span className="badge approved">Verified</span></p>
        </div>
      </div>
    );
  }

  return (
    <div className="form-container" style={{ maxWidth: '600px' }}>
      <h2>Register a Nominee</h2>
      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      
      <form onSubmit={handleRegister}>
        <div className="dashboard-grid">
          <div className="form-group">
            <label>Name</label>
            <input type="text" className="form-control" required
                   value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Relation</label>
            <input type="text" className="form-control" required
                   value={formData.relation} onChange={e => setFormData({...formData, relation: e.target.value})} />
          </div>
        </div>
        <div className="dashboard-grid">
          <div className="form-group">
            <label>Email</label>
            <input type="email" className="form-control" required
                   value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input type="text" className="form-control" required
                   value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
          </div>
        </div>
        <div className="form-group">
          <label>Address</label>
          <textarea className="form-control" required
                    value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
        </div>
        <div className="form-group">
          <label>Nominee Biometric Capture</label>
          <WebcamCapture onCapture={(file) => setBiometric(file)} />
        </div>
        <button type="submit" className="btn btn-primary">Link Nominee</button>
      </form>
    </div>
  );
};

export default NomineeRegistration;
