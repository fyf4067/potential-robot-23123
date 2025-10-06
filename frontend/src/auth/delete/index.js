import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import "../../static/css/auth/authButton.css";
import "../../static/css/options/options-button.css";
import "../../static/css/auth/authPage.css";
import tokenService from "../../services/token.service";
import { useNavigate } from 'react-router-dom';
import jwt_decode from "jwt-decode";


const Delete = () => {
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
    const [deleteMessage, setDeleteMessage] = useState("");
    const [deleting, setDeleting] = useState(false);
    function sendDeleteRequest() {
        if (!window.confirm('Are you really sure you want to delete your account? This action cannot be undone.')) return;
        setDeleteMessage("");
        setDeleting(true);
        // Normalize token: tokenService may return the raw token string or an object in some cases
        const jwt = tokenService.getLocalAccessToken();
        const tokenValue = typeof jwt === 'string' ? jwt : (jwt && (jwt.token || jwt.accessToken || jwt.value)) || null;
        const targetUsername = username || "";

        // Helpful debug logs (will appear in browser console)
        // eslint-disable-next-line no-console
        console.log('Deleting account', { targetUsername, tokenValue });

        fetch(`/api/v1/auth/delete/${encodeURIComponent(targetUsername)}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                ...(tokenValue ? { 'Authorization': `Bearer ${tokenValue}` } : {}),
            }
        })
            .then(async response => {
                // Try to parse JSON, but if it fails get plain text
                let data = {};
                try {
                    data = await response.json();
                } catch (e) {
                    try {
                        data = { message: await response.text() };
                    } catch (e2) {
                        data = {};
                    }
                }

                if (response.ok) {
                    tokenService.removeUser();
                    window.alert(data.message || 'Account deleted');
                    navigate('/');
                } else {
                    // Show status and message for easier debugging
                    const message = data.message || data.error || `Request failed (${response.status} ${response.statusText})`;
                    setDeleteMessage(message);
                    // eslint-disable-next-line no-console
                    console.error('Delete failed', { status: response.status, statusText: response.statusText, data });
                }
            })
            .catch(err => {
                setDeleteMessage(err?.message || 'Failed to delete account');
                // eslint-disable-next-line no-console
                console.error('Delete request error', err);
            })
            .finally(() => setDeleting(false));
    }

    return (
        <div className='profile-background'>
                <div className="profile-container">
                    <div className="auth-form-container">
                        <h2 className="logout-text">
                            Are you sure you want to delete your account?
                        </h2>
                        <div className="options-row">
                            <button className="logout-btn blue" onClick={() => window.location.href = "/profile"}>
                                No
                            </button>
                            <button className="logout-btn red" onClick={() => sendDeleteRequest()}>
                                Yes
                            </button>
                        </div>
                    </div>
                </div>
            </div>
    );
};

export default Delete;