import React, { useState, useEffect } from 'react';
import "../../static/css/profile/profile.css";
import jwt_decode from "jwt-decode";
import { useNavigate } from 'react-router-dom';
import tokenService from "../../services/token.service";
import { playClickSound } from "../../components/audio";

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

const handleDeleteAccount = () => {
    navigate('/delete');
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
                    <button className='profile-button' onClick={()=>{playClickSound(); handleEditProfile();}}>
                        Editar Perfil
                    </button>
                    <button className='profile-button' onClick={()=>{playClickSound();handleLogout();}}>
                        Cerrar Sesión
                    </button>
                    <button className='profile-button-red' onClick={()=>{playClickSound();handleDeleteAccount();}}>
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