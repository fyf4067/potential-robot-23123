import { Link, useNavigate } from "react-router-dom";
import tokenService from "../services/token.service";
import useFetchState from "../util/useFetchState";
import { useState, useEffect } from "react";
import CreateGameModal from "../components/createGameModal";
import JoinPasswordModal from "../components/joinPasswordModal";
import { useIsAdmin } from "../hooks/useIsAdmin";
import { useUserId } from "../hooks/useGetId";
import { playClickSound } from "../components/audio";
import "../static/css/matches/matches.css";

export default function MatchList() {
  const isAdmin = useIsAdmin();
  const navigate = useNavigate();
  const jwt = tokenService.getLocalAccessToken();
  const isLogin = !!jwt;
  const userId = useUserId();

  const [matches, setMatches] = useFetchState([], `/api/v1/matches/joinable`, jwt);
  const [showCreateGame, setShowCreateGame] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [playerCounts, setPlayerCounts] = useState({});
  const volume = 100;

  // --- Modal de creación de partida ---
  const handleCreateGameClick = () => {
    playClickSound(volume / 100);
    if (isLogin) {
      setShowCreateGame(true);
    } else {
      window.alert("You must be logged in to create a game.");
    }
  };

  const handleCloseCreateGameModal = () => setShowCreateGame(false);

  const handleStartGame = (settings) => {
    setShowCreateGame(false);
    navigate("/gameLobby", { state: { settings } });
  };

  // --- Modal para unirse con contraseña ---
  const handleJoinPrivateClick = (match) => {
    if (!isLogin) {
      window.alert("You must be logged in to join a game.");
      return;
    }
    setSelectedMatch(match);
    setShowJoinModal(true);
  };

  // --- Unirse a partida pública ---
  const handleJoin = async (match) => {
    if (!isLogin) {
      window.alert("You must be logged in to join a game.");
      return;
    }
    if (playerCounts[match.id] >= match.maxPlayers) {
      window.alert("This match is full. Please join another match.");
      return;
    }

    playClickSound(volume / 100);

    try {
      const response = await fetch("/api/v1/player-matches", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jwt}`,
        },
        body: JSON.stringify({
          player: { id: userId },
          match: { id: match.id },
          isHisTurn: false,
          isSpectator: false,
          position: null,
          score: 0,
        }),
      });

      if (response.ok) {
        const newPlayerMatch = await response.json();
        console.log("PlayerMatch created:", newPlayerMatch);

        setSelectedMatch(match);
        navigate(`/gameLobby/${match.id}`);
      } else {
        const errorData = await response.text();
        console.error("Failed to join match:", errorData);
        window.alert("Error joining match. Please try again.");
      }
    } catch (error) {
      console.error("Network error joining match:", error);
      window.alert("Network error joining match.");
    }
  };

  // --- Confirmar unión a partida privada ---
  const handleConfirmJoin = async (password) => {
    if (!selectedMatch) return;
    
    // Verificar si hay espacio en la partida
    if (playerCounts[selectedMatch.id] >= selectedMatch.maxPlayers) {
      window.alert("This match is full. Please join another match.");
      setShowJoinModal(false);
      setSelectedMatch(null);
      return;
    }

    try {
      // 1. Primero obtener los detalles de la partida para verificar la contraseña
      const matchRes = await fetch(`/api/v1/matches/${selectedMatch.id}`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });

      if (!matchRes.ok) {
        throw new Error("Could not verify match password");
      }

      const matchDetails = await matchRes.json();
      if (matchDetails.password !== password) {
        alert("Incorrect password.");
        return;
      }

      // 2. Si la contraseña es correcta, crear el PlayerMatch
      const joinRes = await fetch("/api/v1/player-matches", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jwt}`,
        },
        body: JSON.stringify({
          player: { id: userId },
          match: { id: selectedMatch.id },
          isHisTurn: false,
          isSpectator: false,
          position: null,
          score: 0,
        }),
      });

      if (joinRes.ok) {
        const newPlayerMatch = await joinRes.json();
        console.log("PlayerMatch created:", newPlayerMatch);
        playClickSound(volume / 100);
        navigate(`/gameLobby/${selectedMatch.id}`);
      } else {
        const errorData = await joinRes.text();
        console.error("Failed to join match:", errorData);
        window.alert("Error joining match. Please try again.");
      }
    } catch (err) {
      console.error("Error joining private match:", err);
      window.alert("Error joining match. Please try again.");
    } finally {
      setShowJoinModal(false);
      setSelectedMatch(null);
    }
  };

  // --- Obtener número de jugadores ---
  useEffect(() => {
    if (!matches.length) return;

    const fetchPlayerCounts = async () => {
      try {
        const counts = {};
        await Promise.all(
          matches.map(async (m) => {
            try {
              const res = await fetch(`/api/v1/player-matches/countMatches/${m.id}`, {
                headers: { Authorization: `Bearer ${jwt}` },
              });
              counts[m.id] = res.ok ? await res.json() : 0;
            } catch {
              counts[m.id] = 0;
            }
          })
        );
        setPlayerCounts(counts);
      } catch (err) {
        console.error("Error fetching player counts:", err);
      }
    };

    fetchPlayerCounts();
  }, [matches, jwt]);

  return (
    <div className="matches-page-container">
      <h1 className="matches-title">Matches</h1>

      <button className="button-create" onClick={handleCreateGameClick}>
        Create Game
      </button>

      <div className="matches-table-container">
        <table className="matches-table">
          <thead>
            <tr>
              <th className="matches-header">Name</th>
              <th className="matches-header">Accessibility</th>
              <th className="matches-header">Players</th>
              <th className="matches-header">Actions</th>
            </tr>
          </thead>
          <tbody className="matches-row">
            {matches.map((m) => (
              <tr key={m.id}>
                <td className="matches-cell">{m.name}</td>
                <td className="matches-cell">
                  {m.password === null ? "Public 🌎" : "Private 🔒"}
                </td>
                <td className="matches-cell">
                  {playerCounts[m.id] !== undefined
                    ? `${playerCounts[m.id]} / ${m.maxPlayers}`
                    : `0 / ${m.maxPlayers}`}
                </td>
                <td className="matches-cell">
                  <div className="matches-action-buttons">
                    {m.password === null ? (
                      <>
                        <button
                          className="button-edit"
                          onClick={() => handleJoin(m)}
                        >
                          Join
                        </button>
                        <Link to={`/spectate/${m.id}`} className="button-edit">
                          Spectate 👀
                        </Link>
                      </>
                    ) : (
                      <>
                        <button
                          className="button-edit"
                          onClick={() => handleJoinPrivateClick(m)}
                        >
                          Join
                        </button>
                        <Link to={`/spectate/${m.id}`} className="button-edit">
                          Spectate 👀
                        </Link>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showJoinModal && (
        <JoinPasswordModal
          onClose={() => setShowJoinModal(false)}
          onConfirm={handleConfirmJoin}
        />
      )}

      {showCreateGame && (
        <CreateGameModal
          onClose={handleCloseCreateGameModal}
          onStart={handleStartGame}
          volume={volume}
        />
      )}
    </div>
  );
}
