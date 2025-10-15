import React, { useState, useEffect } from 'react';
import "../../static/css/profile/profile.css";
import jwt_decode from "jwt-decode";
import { useNavigate } from 'react-router-dom';
import tokenService from "../../services/token.service";
import { playClickSound } from "../../components/audio";
import getIdFromUrl from "../../util/getIdFromUrl";

const Profile = ({volume2}) => {
    const [username, setUsername] = useState("");
    const navigate = useNavigate();
    const id = getIdFromUrl(2);
    console.log(id);

    useEffect(() => {
        const jwt = tokenService.getLocalAccessToken();
        if (jwt) {
            const decoded = jwt_decode(jwt);
            console.log(decoded);
            setUsername(decoded.sub || decoded.username || "Usuario");
        } else {
            setUsername("Usuario");
        }
    }, []);

const handleLogout = () => {
    navigate('/logout');
};

const handleEditProfile = () => {
    navigate('/users/edit');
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
                        <h2 className='no-select'>{username}</h2>
                    </div>
                    <button className='profile-button no-select' onClick={()=>{playClickSound(volume2 / 100); handleEditProfile();}}>
                        Edit profile
                    </button>
                    <button className='profile-button no-select' onClick={()=>{playClickSound(volume2 / 100);handleLogout();}}>
                        Logout
                    </button>
                    <button className='profile-button-red no-select' onClick={()=>{playClickSound(volume2 / 100);handleDeleteAccount();}}>
                        Delete account

                    </button>
                </div>
                <div className='profile-stats'>
                    <h1 className='no-select'>Stats</h1>
                </div>
            </div>
        </div>
  );

};

export default Profile;