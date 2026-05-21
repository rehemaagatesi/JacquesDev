import React from 'react';
import './UserProfile.css'; // Make sure to create this file

function UserProfile() {
    const user = JSON.parse(localStorage.getItem('user'));

    // Helper to get correct image URL
    const getProfileImage = () => {
        if (!user?.profile_image) return null;
        // If already a full URL (social login), use as is
        if (user.profile_image.startsWith('http')) {
            return user.profile_image;
        }
        // If starts with /uploads, don't double the path
        const imagePath = user.profile_image.startsWith('/uploads')
            ? user.profile_image
            : `/uploads/${user.profile_image}`;
        return `http://localhost:8071${imagePath}`;
    };

    return (
        <div className="user-profile profile-centered">
            {user && (
                <>
                    <div className="profile-image-wrapper">
                        {getProfileImage() ? (
                            <img
                                src={getProfileImage()}
                                alt="Profile"
                                className="profile-pic-circle"
                                onError={e => {
                                    e.target.onerror = null;
                                    e.target.src = '/default-profile.jpg'; // fallback image
                                }}
                            />
                        ) : (
                            <div className="profile-initial profile-pic-circle">
                                {user.UserName?.charAt(0).toUpperCase()}
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

export default UserProfile;