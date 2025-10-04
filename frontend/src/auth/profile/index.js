import React, { useState, useEffect } from 'react';
import "../../static/css/profile/profile.css";
import jwt_decode from "jwt-decode";
import  Logout from '../../auth/logout/index';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const [username, setUsername] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const jwt = localStorage.getItem('jwt');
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
    alert('Editar perfil');
};

const handleDeleteAccount = () => {
    if (window.confirm('¿Estás seguro de que deseas eliminar tu cuenta?')) {
        alert('Cuenta eliminada');
    }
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
            ✏️ Editar Perfil
        </button>
        <button className='profile-button-yellow' onClick={handleLogout}>
            🔒 Cerrar Sesión
        </button>
        <button className='profile-button-red' onClick={handleDeleteAccount}>
            🗑️ Eliminar Cuenta
        </button>
    </div>
);
};

export default Profile;