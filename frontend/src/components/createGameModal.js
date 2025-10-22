import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../static/css/createGameModal/createGameModal.css";
import { playClickSound } from "./audio";

const CreateGameModal = ({ onClose, onStart, volume }) => {
  const [roomName, setRoomName] = useState("");
  const [password, setPassword] = useState("");
  const [numPlayers, setNumPlayers] = useState(2);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null);

  const navigate = useNavigate();

  async function handleSubmit() {
    playClickSound?.(volume);

    const numPlayersInt = Number(numPlayers);

    if (Number.isNaN(numPlayersInt) || numPlayersInt < 2 || numPlayersInt > 5) {
      setError("The number of players must be between 2 and 5.");
      return;
    }

    if (!roomName.trim()) {
      setError("Please enter a room name.");
      return;
    }

    const reqBody = {
      name: roomName.trim(),
      password: password?.trim() || null,
      maxPlayers: numPlayersInt,
    };

    setError("");
    setMessage(null);

    try {
      const response = await fetch("/api/v1/matches", {
        headers: { "Content-Type": "application/json" },
        method: "POST",
        body: JSON.stringify(reqBody),
      });

      if (!response.ok) {
        throw new Error("Invalid match creation attempt");
      }

      const data = await response.json();
      console.log("Match created:", data);

      // 🔊 Notifica al componente padre si es necesario
      onStart?.({
        roomName: reqBody.name,
        password: reqBody.password,
        numPlayers: reqBody.maxPlayers,
        serverData: data,
      });

      // ✅ Redirige usando React Router (sin recargar la app)
      navigate(`/gameLobby/${data.id}`);
    } catch (err) {
      console.error(err);
      setMessage(err.message || "Error creating match");
    }
  }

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

        <div className="modal-field green-field">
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
        {message && <p className="modal-message">{message}</p>}

        <div className="modal-buttons">
          <button className="modal-btn primary" onClick={handleSubmit}>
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
