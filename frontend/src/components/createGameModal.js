import React, { useState } from "react";
import "../static/css/createGameModal/createGameModal.css";
import { playClickSound } from "./audio";

const CreateGameModal = ({ onClose, onStart, volume }) => {
  const [roomName, setRoomName] = useState("");
  const [password, setPassword] = useState("");
  const [numPlayers, setNumPlayers] = useState(2);
  const [error, setError] = useState("");

  const handleCreate = () => {
    if (!roomName.trim()) {
      setError("Please enter a room name.");
      return;
    }

    const settings = {
      roomName: roomName.trim(),
      password: password.trim() || null,
      numPlayers: parseInt(numPlayers),
    };

    onStart(settings);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className="modal-title">Create Game</h2>

        <div className="modal-field">
          <label htmlFor="roomName">Room Name</label>
          <input
            type="text"
            id="roomName"
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            placeholder="Enter room name"
          />
        </div>

        <div className="modal-field">
          <label htmlFor="password">Password (optional)</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </div>

        <div className="modal-field">
          <label htmlFor="numPlayers">Number of Players</label>
          <select
            id="numPlayers"
            value={numPlayers}
            onChange={(e) => setNumPlayers(e.target.value)}
          >
            {[2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n} players
              </option>
            ))}
          </select>
        </div>

        {error && <p className="modal-error">{error}</p>}

        <div className="modal-buttons">
          <button className="modal-btn primary" onClick={handleCreate}>
            Create
          </button>
          <button className="modal-btn secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateGameModal;