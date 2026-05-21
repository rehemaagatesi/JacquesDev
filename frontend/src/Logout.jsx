import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Logout() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await axios.post("http://localhost:8071/logout");
            // Clear user session or token if applicable
            // For example, remove user data from local storage
            localStorage.removeItem('user'); // Adjust based on your implementation
            navigate("/login"); // Redirect to login page after logout
        } catch (err) {
            console.error('Logout failed:', err);
        }
    };

    return (
        <button onClick={handleLogout} className="btn btn-danger">
            Logout
        </button>
    );
}

export default Logout;