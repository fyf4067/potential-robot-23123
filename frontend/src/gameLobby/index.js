import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../static/css/matchLobby/matchLobby.css";
import tokenService from "../services/token.service";
import { useUserId } from "../hooks/useGetId";

export default function GameLobby() {
  const { id: matchId } = useParams();
  const [usernames, setUsernames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const currentUser = tokenService.getUser();
  const currentUsername = currentUser?.username ?? null;
  const currentUserId = useUserId();

  useEffect(() => {
    if (!matchId) return;
    let mounted = true;

    const fetchUsernames = async () => {
      setLoading(true);
      setError(null);
      try {
        const jwt = tokenService.getLocalAccessToken();
        const res = await fetch(`/api/v1/player-matches/match/${matchId}/players`, {
          headers: jwt ? { Authorization: `Bearer ${jwt}` } : {},
        });
        if (!res.ok) throw new Error(`Failed to load players: ${res.status}`);
        const names = await res.json();
        if (mounted) setUsernames(Array.isArray(names) ? names : []);
      } catch (err) {
        console.error("Error fetching player usernames:", err);
        if (mounted) setError(err.message || "Error fetching players");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchUsernames();

    return () => {
      mounted = false;
    };
  }, [matchId]);

  const handleForfeit = async () => {
    if (!currentUserId) {
      alert("No se ha podido identificar al usuario.");
      return;
    }

    if (!window.confirm("Do you confirm?")) return;

    try {
      const jwt = tokenService.getLocalAccessToken();
      const res = await fetch(`/api/v1/player-matches/forfeit/${matchId}/${currentUserId}`, {
        method: "DELETE",
        headers: jwt ? { Authorization: `Bearer ${jwt}` } : {},
      });

      if (res.ok) {
        alert("Has abandonado la partida.");
        navigate("/joinableMatches");
      } else {
        alert(`Error al abandonar la partida: ${res.status}`);
      }
    } catch (err) {
      console.error("Error al abandonar:", err);
      alert("No se pudo abandonar la partida.");
    }
  };

  return (
    <div className="lobby-container">
      <div className="lobby-header">
        <h2>Game Lobby</h2>
        <div className="ready-summary">{usernames.length} players</div>
      </div>

      {loading ? (
        <div className="players-loading">Loading players...</div>
      ) : error ? (
        <div className="players-error">{error}</div>
      ) : (
        <ul className="players-list">
          {usernames.map((name, idx) => (
            <li
              key={`${name}-${idx}`}
              className={`player-item ${name === currentUsername ? "player-current" : ""}`}
            >
              <div className="player-name">{name}</div>
            </li>
          ))}
        </ul>
      )}
      <div className="lobby-actions">
        <button className="btn-forfeit" onClick={handleForfeit}>
          Abandonar partida
        </button>
      </div>
    </div>
  );
}
