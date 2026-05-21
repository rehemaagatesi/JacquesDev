import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FiMail } from 'react-icons/fi';
import './AuthForms.css';

function ForgotPassword() {
    const [Email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');

        try {
            const response = await axios.post("http://localhost:8071/forgot-password", { Email });
            setMessage(response.data.message);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to send reset link');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="neumorphic-container">
            <div className="neumorphic-card">
                <h2 className="neumorphic-title">Reset Password</h2>
                {error && <div className="neumorphic-alert">{error}</div>}
                {message && <div className="neumorphic-success">{message}</div>}
                
                <form onSubmit={handleSubmit} className="neumorphic-form">
                    <div className="neumorphic-input-group">
                        <FiMail className="input-icon" />
                        <input
                            type="email"
                            name="Email"
                            placeholder="Email"
                            value={Email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="neumorphic-input"
                        />
                    </div>

                    <button type="submit" className="neumorphic-button" disabled={loading}>
                        {loading ? 'Sending...' : 'Send Reset Link'}
                    </button>
                </form>

                <div className="neumorphic-footer">
                    <Link to="/" className="neumorphic-link">Back to Login</Link>
                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;