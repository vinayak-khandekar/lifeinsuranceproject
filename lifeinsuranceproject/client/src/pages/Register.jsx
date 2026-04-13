import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import WebcamCapture from '../components/WebcamCapture';

const API_URL = 'http://localhost:5000/api/auth';

const Register = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', address: '', password: ''
  });
  const [biometric, setBiometric] = useState(null);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!biometric) {
      setError('Please capture your biometric photo');
      return;
    }

    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    data.append('biometricImage', biometric);

    try {
      await axios.post(`${API_URL}/register`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setStep(2);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/verify-otp`, { email: formData.email, otp });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed');
    }
  };

  return (
    <div className="form-container">
      <h2>{step === 1 ? 'Register Account' : 'Verify Email OTP'}</h2>
      {error && <div className="alert alert-error">{error}</div>}
      
      {step === 1 ? (
        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label>Name</label>
            <input type="text" className="form-control" required 
                   value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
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
          <div className="form-group">
            <label>Address</label>
            <textarea className="form-control" required
                      value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" className="form-control" required placeholder="Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char"
                   value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Biometric Authentication</label>
            <WebcamCapture onCapture={(file) => setBiometric(file)} />
          </div>
          <button type="submit" className="btn btn-primary">Register</button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOTP}>
          <p>Please enter the OTP sent to {formData.email}</p>
          <div className="form-group">
            <label>OTP</label>
            <input type="text" className="form-control" required
                   value={otp} onChange={e => setOtp(e.target.value)} />
          </div>
          <button type="submit" className="btn btn-primary">Verify & Proceed</button>
        </form>
      )}
    </div>
  );
};

export default Register;
