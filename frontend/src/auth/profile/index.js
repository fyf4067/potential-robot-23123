import React, { useState, useEffect } from 'react';
import "../../static/css/profile/profile.css";
import jwt_decode from "jwt-decode";
import { useNavigate } from 'react-router-dom';
import tokenService from "../../services/token.service";

const Profile = () => {
    const [username, setUsername] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const jwt = tokenService.getLocalAccessToken();
        if (jwt) {
            const decoded = jwt_decode(jwt);
            setUsername(decoded.sub || decoded.username || "Usuario");
        } else {
            setUsername("Usuario");
        }
    }, []);

const handleLogout = () => {
    navigate('/logout');
};

const handleEditProfile = () => {
    alert('Edit profile');
};

const [deleteMessage, setDeleteMessage] = useState("");
const [deleting, setDeleting] = useState(false);

const handleDeleteAccount = () => {
    if (!window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) return;
    setDeleteMessage("");
    const jwt = tokenService.getLocalAccessToken();
    const targetUsername = username || "";
    fetch(`/api/v1/auth/delete/${encodeURIComponent(targetUsername)}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${jwt}`
        }
    })
    .then(async response => {
        const data = await response.json().catch(() => ({}));
        if (response.ok) {
            tokenService.removeUser();
            window.alert(data.message || 'Account deleted');
            navigate('/');
        } else {
            setDeleteMessage(data.message || 'Failed to delete account');
        }
    })
    .catch(err => setDeleteMessage(err.message || 'Failed to delete account'))
    .finally(() => setDeleting(false));
};

return (
    <div className='profile-container'>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
            <img
                src={`https://ui-avatars.com/api/?name=${username || "Usuario"}&background=6d28d9&color=fff&size=96`}
                alt="Avatar"
                style={{
                    borderRadius: '50%',
                    boxShadow: '0 2px 8px rgba(109,40,217,0.15)',
                    marginBottom: 12
                }}
            />
            <h2 style={{ margin: 0, color: '#6d28d9', fontWeight: 700 }}>{username}</h2>
        </div>
        <button className='profile-button' onClick={handleEditProfile}>
            ✏️ Edit Profile
        </button>
        <button className='profile-button-yellow' onClick={handleLogout}>
            🔒 Logout
        </button>
        {deleteMessage && (
            <div style={{ color: '#721c24', backgroundColor: '#f8d7da', padding: '0.5em', borderRadius: 4, marginBottom: 12 }}>
                {deleteMessage}
            </div>
        )}
        <button className='profile-button-red' onClick={handleDeleteAccount} disabled={deleting}>
            {deleting ? 'Deleting...' : '🗑️ Delete Account'}
        </button>
    </div>
);
};

export default Profile;