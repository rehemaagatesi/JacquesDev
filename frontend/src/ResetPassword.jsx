import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiLock } from 'react-icons/fi';
import './AuthForms.css';

function ResetPassword() {
    const [Password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const token = new URLSearchParams(location.search).get('token');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');

        if (Password !== confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        try {
            const response = await axios.post("http://localhost:8071/reset-password", { token, Password });
            setMessage(response.data.message);
            setTimeout(() => navigate("/"), 2000);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to reset password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="neumorphic-container">
            <div className="neumorphic-card">
                <h2 className="neumorphic-title">Set New Password</h2>
                {error && <div className="neumorphic-alert">{error}</div>}
                {message && <div className="neumorphic-success">{message}</div>}
                
                <form onSubmit={handleSubmit} className="neumorphic-form">
                    <div className="neumorphic-input-group">
                        <FiLock className="input-icon" />
                        <input
                            type="password"
                            name="Password"
                            placeholder="New Password"
                            value={Password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="neumorphic-input"
                        />
                    </div>

                    <div className="neumorphic-input-group">
                        <FiLock className="input-icon" />
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm New Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            className="neumorphic-input"
                        />
                    </div>

                    <button type="submit" className="neumorphic-button" disabled={loading}>
                        {loading ? 'Resetting...' : 'Reset Password'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ResetPassword;