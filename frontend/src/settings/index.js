import React, { useState } from 'react';

const SettingsPage = () => {
    const [volume, setVolume] = useState(50);
    const [theme, setTheme] = useState('light');
    const [notifications, setNotifications] = useState(true);

    const handleVolumeChange = (e) => {
        setVolume(Number(e.target.value));
        // Aquí podrías integrar la lógica para cambiar el volumen global de la web
    };

    const handleThemeChange = (e) => {
        setTheme(e.target.value);
        // Aquí podrías integrar la lógica para cambiar el tema de la web
    };

    const handleNotificationsChange = (e) => {
        setNotifications(e.target.checked);
        // Aquí podrías integrar la lógica para activar/desactivar notificaciones
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '400px', margin: 'auto' }}>
            <h2>Ajustes de la Web</h2>
            <div style={{ marginBottom: '1rem' }}>
                <label>
                    Volumen: {volume}
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={volume}
                        onChange={handleVolumeChange}
                        style={{ width: '100%' }}
                    />
                </label>
            </div>
            <div style={{ marginBottom: '1rem' }}>
                <label>
                    Tema:
                    <select value={theme} onChange={handleThemeChange} style={{ marginLeft: '1rem' }}>
                        <option value="light">Claro</option>
                        <option value="dark">Oscuro</option>
                    </select>
                </label>
            </div>
            <div style={{ marginBottom: '1rem' }}>
                <label>
                    Notificaciones:
                    <input
                        type="checkbox"
                        checked={notifications}
                        onChange={handleNotificationsChange}
                        style={{ marginLeft: '1rem' }}
                    />
                </label>
            </div>
        </div>
    );
};

export default SettingsPage;