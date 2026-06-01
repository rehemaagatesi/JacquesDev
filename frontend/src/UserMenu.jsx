// UserMenu.js
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiSettings, FiLogOut } from 'react-icons/fi';

function UserMenu({ username, profileImage, onProfileClick }) {
    const [showMenu, setShowMenu] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        // Clear user session
        localStorage.removeItem('user');
        navigate('/');
    };

    return (
        <div className="position-absolute top-0 end-0 m-3" style={{ zIndex: 200 }}>
            <div className="d-flex align-items-center">
                <button
                    className="btn btn-outline-light d-flex align-items-center"
                    onClick={() => setShowMenu(!showMenu)}
                    style={{ borderRadius: '50%', padding: 0, width: 48, height: 48, overflow: 'hidden', background: 'white' }}
                >
                    {profileImage ? (
                        <img
                            src={profileImage}
                            alt="Profile"
                            style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }}
                            onError={e => {
                                e.target.onerror = null;
                                e.target.src = '/default-profile.jpg';
                            }}
                        />
                    ) : (
                        <span style={{
                            width: 40,
                            height: 40,
                            borderRadius: '50%',
                            background: '#e0e5ec',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold',
                            color: '#6b7b8c',
                            fontSize: 22
                        }}>
                            {username?.charAt(0).toUpperCase()}
                        </span>
                    )}
                </button>

                {showMenu && (
                    <div className="position-absolute top-100 end-0 mt-2 bg-white rounded shadow-lg p-2" style={{ minWidth: 160 }}>
                        <button
                            className="dropdown-item d-flex align-items-center mb-1"
                            onClick={() => {
                                setShowMenu(false);
                                if (onProfileClick) onProfileClick();
                            }}
                        >
                            <span className="me-2">👤</span> Profile
                        </button>
                        <Link to="/settings" className="dropdown-item d-flex align-items-center mb-1" onClick={() => setShowMenu(false)}>
                            <FiSettings className="me-2" /> Settings
                        </Link>
                        <button
                            className="btn btn-sm btn-danger d-flex align-items-center w-100 mt-2"
                            onClick={handleLogout}
                        >
                            <FiLogOut className="me-2" /> Logout
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default UserMenu;