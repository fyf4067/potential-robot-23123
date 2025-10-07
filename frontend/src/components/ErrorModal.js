import React from 'react';
import './formGenerator/css/ErrorModal.css';

export default function ErrorModal({ isVisible, message, onClose }) {
  if (!isVisible) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container">
        <h3 style={{ color: "black" }}>{message}</h3>
        <button onClick={onClose} className="close-btn">Cerrar</button>
      </div>
    </div>
  );
}
