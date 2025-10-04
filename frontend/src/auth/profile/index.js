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
        <div className='profile-background'>
            <div className='profile-container'>
                <div className='profile-info'>
                    <div className='profile-header'>
                        <img className='avatar'
                            src={`https://ui-avatars.com/api/?name=${username || "Usuario"}&background=ffd87a&color=fff&size=96`}
                            alt="Avatar"
                        />
                        <h2>{username}</h2>
                    </div>
                    <button className='profile-button' onClick={handleEditProfile}>
                        Editar Perfil
                    </button>
                    <button className='profile-button' onClick={handleLogout}>
                        Cerrar Sesión
                    </button>
                    <button className='profile-button-red' onClick={handleDeleteAccount}>
                        Eliminar Cuenta
                    </button>
                </div>
                <div className='profile-stats'>
                    <h1>Estadísticas</h1>
                </div>
            </div>
        </div>
  );

};

export default Profile;