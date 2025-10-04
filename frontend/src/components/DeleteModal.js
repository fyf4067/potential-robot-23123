import React from 'react';
import './formGenerator/css/DeleteModal.css';

export default function DeleteModal({ isVisible, onCancel, onConfirm, children }) {
  if (!isVisible) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <h3>Please confirm deletion</h3>
        {children}

        <button className="btn cancel" onClick={onCancel}>
          ❌ Cancel
        </button>
        <button className="btn confirm" onClick={onConfirm}>
          🗑 Confirm delete
        </button>
      </div>
    </div>
  );
}
