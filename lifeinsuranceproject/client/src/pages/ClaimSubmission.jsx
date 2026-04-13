import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Upload } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/claim';
const NOMINEE_API = 'http://localhost:5000/api/nominee';

const ClaimSubmission = () => {
  const [nomineeId, setNomineeId] = useState('');
  const [formData, setFormData] = useState({
    dateOfDeath: '', hospitalName: '', claimReason: '',
    accountNumber: '', ifscCode: '', bankName: ''
  });
  const [files, setFiles] = useState({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    // Basic auto-fill if nominee exists for current user
    const fetchNominee = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(NOMINEE_API, { headers: { Authorization: `Bearer ${token}` } });
        if (res.data) setNomineeId(res.data._id);
      } catch (err) {
        console.error(err);
      }
    };
    fetchNominee();
  }, []);

  const handleFileChange = (e) => {
    setFiles({ ...files, [e.target.name]: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    if (!nomineeId) {
      setError('You must have a registered nominee to submit a claim');
      return;
    }

    const data = new FormData();
    data.append('nomineeId', nomineeId);
    data.append('userId', user.id);
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    
    // Append all files
    const fileFields = ['deathCertificate', 'hospitalBill', 'medicalReport', 'policyDocument', 'nomineeIdProof', 'addressProof', 'bankProof'];
    for (let field of fileFields) {
      if (!files[field]) {
        setError(`Please upload the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
        return;
      }
      data.append(field, files[field]);
    }

    try {
      await axios.post(API_URL, data, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      });
      setSuccess('Claim submitted successfully. We will review it shortly.');
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit claim');
    }
  };

  return (
    <div className="form-container" style={{ maxWidth: '800px' }}>
      <h2>Submit an Insurance Claim</h2>
      <p style={{ marginBottom: '2rem' }}>Please fill out all the necessary details and upload valid documents.</p>
      
      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit}>
        <div className="dashboard-grid">
          <div className="form-group">
            <label>Date of Death</label>
            <input type="date" className="form-control" required
                   value={formData.dateOfDeath} onChange={e => setFormData({...formData, dateOfDeath: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Hospital Name</label>
            <input type="text" className="form-control" required
                   value={formData.hospitalName} onChange={e => setFormData({...formData, hospitalName: e.target.value})} />
          </div>
        </div>

        <div className="form-group">
          <label>Reason / Details of Demise</label>
          <textarea className="form-control" required rows={3}
                    value={formData.claimReason} onChange={e => setFormData({...formData, claimReason: e.target.value})} />
        </div>

        <h3 style={{ marginTop: '2rem' }}>Bank Details for Claim Settlement</h3>
        <div className="dashboard-grid">
          <div className="form-group">
            <label>Account Number</label>
            <input type="text" className="form-control" required
                   value={formData.accountNumber} onChange={e => setFormData({...formData, accountNumber: e.target.value})} />
          </div>
          <div className="form-group">
            <label>IFSC Code</label>
            <input type="text" className="form-control" required
                   value={formData.ifscCode} onChange={e => setFormData({...formData, ifscCode: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Bank Name</label>
            <input type="text" className="form-control" required
                   value={formData.bankName} onChange={e => setFormData({...formData, bankName: e.target.value})} />
          </div>
        </div>

        <h3 style={{ marginTop: '2rem' }}>Required Documents</h3>
        <p style={{ fontSize: '0.9rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>All documents must be clear and legible.</p>
        
        <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
          {['deathCertificate', 'hospitalBill', 'medicalReport', 'policyDocument', 'nomineeIdProof', 'addressProof', 'bankProof'].map((field) => (
            <div className="form-group" key={field}>
              <label style={{ textTransform: 'capitalize' }}>{field.replace(/([A-Z])/g, ' $1').trim()}</label>
              <input type="file" name={field} className="form-control" required onChange={handleFileChange} />
            </div>
          ))}
        </div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          <Upload size={18} /> Submit Claim Documents
        </button>
      </form>
    </div>
  );
};

export default ClaimSubmission;
