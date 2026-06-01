import React, { useState } from 'react';
import { FiUser, FiSettings, FiLogOut } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './UserDropdown.css';

function UserDropdown() {
    // ... existing state and hooks ...

    // Add this helper function
    const getProfileImage = () => {
        if (!user?.profile_image) return null;
        
        // Check if it's already a full URL (from social login) or a local path
        if (user.profile_image.startsWith('http')) {
            return user.profile_image;
        }
        
        // Handle both cases where the path might or might not start with /uploads
        const imagePath = user.profile_image.startsWith('/uploads') 
            ? user.profile_image 
            : `/uploads/${user.profile_image}`;
            
        return `http://localhost:8071${imagePath}`;
    };

    return (
        <div className="user-dropdown">
            <div className="user-profile" onClick={() => setIsOpen(!isOpen)}>
                {getProfileImage() ? (
                    <img 
                        src={getProfileImage()}
                        alt="Profile" 
                        className="profile-image" 
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'path/to/default/image.png';
                        }}
                    />
                ) : (
                    <div className="profile-initial">
                        {user?.UserName?.charAt(0).toUpperCase()}
                    </div>
                )}
                <span className="username">{user?.UserName}</span>
            </div>
            {/* ... rest of the component ... */}
        </div>
    );
}

export default UserDropdown;