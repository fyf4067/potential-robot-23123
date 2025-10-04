import React, { useState, useEffect } from 'react';
import "../../static/css/profile/profile.css";
import jwt_decode from "jwt-decode";

const Profile = () => {
    const [username, setUsername] = useState("");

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
        alert('Sesión cerrada');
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