import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiCamera, FiArrowLeft } from 'react-icons/fi';
import './AuthForms.css';

function SignUp() {
    const [formData, setFormData] = useState({
        UserName: '',
        Email: '',
        Password: ''
    });
    const [profileImage, setProfileImage] = useState(null);
    const [previewImage, setPreviewImage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.match('image.*')) {
                setError('Please select an image file (JPEG, PNG, GIF)');
                return;
            }
            if (file.size > 2 * 1024 * 1024) {
                setError('Image size should be less than 2MB');
                return;
            }
            setProfileImage(file);
            setPreviewImage(URL.createObjectURL(file));
            setError('');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (!profileImage) {
            setError('Profile image is required');
            setLoading(false);
            return;
        }

        const data = new FormData();
        data.append('UserName', formData.UserName);
        data.append('Email', formData.Email);
        data.append('Password', formData.Password);
        data.append('profileImage', profileImage);

        try {
            const response = await axios.post("http://localhost:8071/signup", data, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            
            if (response.data.success) {
                navigate("/");
            } else {
                setError(response.data.error || 'Registration failed');
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="neumorphic-container">
            <div className="neumorphic-card">
                <h2 className="neumorphic-title">Create Account</h2>
                {error && <div className="neumorphic-alert">{error}</div>}
                
                <form onSubmit={handleSubmit} className="neumorphic-form">
                    <div className="profile-image-upload">
                        <label htmlFor="profileImage">
                            {previewImage ? (
                                <img src={previewImage} alt="Preview" className="profile-preview" />
                            ) : (
                                <div className="image-placeholder">
                                    <FiCamera size={24} />
                                    <span>Upload Profile Image</span>
                                </div>
                            )}
                            <input
                                type="file"
                                id="profileImage"
                                name="profileImage"
                                accept="image/*"
                                onChange={handleImageChange}
                                required
                                style={{
                                    position: 'absolute',
                                    opacity: 0,
                                    width: 1,
                                    height: 1,
                                    overflow: 'hidden',
                                    clip: 'rect(0 0 0 0)',
                                    whiteSpace: 'nowrap',
                                }}

                            />
                        </label>
                    </div>

                    <div className="neumorphic-input-group">
                        <FiUser className="input-icon" />
                        <input
                            type="text"
                            name="UserName"
                            placeholder="Username"
                            value={formData.UserName}
                            onChange={handleInputChange}
                            required
                            className="neumorphic-input"
                        />
                    </div>

                    <div className="neumorphic-input-group">
                        <FiMail className="input-icon" />
                        <input
                            type="email"
                            name="Email"
                            placeholder="Email"
                            value={formData.Email}
                            onChange={handleInputChange}
                            required
                            className="neumorphic-input"
                        />
                    </div>

                    <div className="neumorphic-input-group">
                        <FiLock className="input-icon" />
                        <input
                            type="password"
                            name="Password"
                            placeholder="Password"
                            value={formData.Password}
                            onChange={handleInputChange}
                            required
                            minLength="6"
                            className="neumorphic-input"
                        />
                    </div>

                    <button type="submit" className="neumorphic-button" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <div className="neumorphic-footer">
                    <Link to="/" className="neumorphic-link">
                        <FiArrowLeft /> Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default SignUp;