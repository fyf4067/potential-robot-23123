import React, { useEffect, useState } from "react";
import '../static/css/matchLobby/matchLobby.css';

// Simple GameLobby component
// Props (optional):
// - players: initial array of { id, name, ready }
// - currentUserId: id of the local user

export default function GameLobby({ players: initialPlayers = null, currentUserId = null }) {
  const [players, setPlayers] = useState(
    initialPlayers || [
      { id: 1, name: "Alice", ready: false },
      { id: 2, name: "Bob", ready: false },
      { id: 3, name: "Carol", ready: false },
    ]
  );

  // If no currentUserId provided, use the first player as current
  const effectiveCurrentUserId = currentUserId ?? players[0]?.id;

  useEffect(() => {
    // keep players in sync if parent changes initialPlayers
    if (initialPlayers) setPlayers(initialPlayers);
  }, [initialPlayers]);

  function toggleReadyFor(id) {
    setPlayers((prev) => prev.map((p) => (p.id === id ? { ...p, ready: !p.ready } : p)));
  }

  function handleReadyClick() {
    toggleReadyFor(effectiveCurrentUserId);
  }

  const readyCount = players.filter((p) => p.ready).length;

  return (
    <div className="lobby-container">
      <div className="lobby-header">
        <h2>Game Lobby</h2>
        <div className="ready-summary">{readyCount} / {players.length} ready</div>
      </div>

      <ul className="players-list">
        {players.map((p) => (
          <li key={p.id} className={`player-item ${p.ready ? "player-ready" : ""}`}>
            <div className="player-name">{p.name}</div>
            <div className="player-actions">
              <span className="player-status">{p.ready ? "Ready" : "Not ready"}</span>
              <button
                className="small-btn"
                onClick={() => toggleReadyFor(p.id)}
              >
                {p.ready ? "Unready" : "Ready"}
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="lobby-footer">
        <button className="primary-btn" onClick={handleReadyClick}>Ready!</button>
      </div>
    </div>
  );
}
