import React, { useState } from "react";
import "../static/css/matches/joinPasswordModal.css";

const JoinPasswordModal = ({ onClose, onConfirm }) => {
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm(password);
  };

  return (
    <div className="join-modal-overlay">
      <div className="join-modal-container">
        <h2 className="join-modal-title">Enter Match Password</h2>
        <form onSubmit={handleSubmit} className="join-modal-form">
          <input
            type="password"
            className="join-modal-input"
            placeholder="Password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className="join-modal-buttons">
            <button type="submit" className="button-edit">
              Join
            </button>
            <button type="button" className="button-cancel" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JoinPasswordModal;