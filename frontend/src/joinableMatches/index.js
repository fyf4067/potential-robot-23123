import { Link, useNavigate } from "react-router-dom";
import tokenService from "../services/token.service";
import useFetchState from "../util/useFetchState";
import { useState, useEffect } from "react";
import CreateGameModal from "../components/createGameModal";
import JoinPasswordModal from "../components/joinPasswordModal";
import jwtDecode from "jwt-decode";
import '../static/css/matches/matches.css';
import { useIsAdmin } from "../hooks/useIsAdmin";
import { playClickSound } from "../components/audio";

const imgnotfound = "https://cdn-icons-png.flaticon.com/512/5778/5778223.png";

export default function AchievementList() {
  const isAdmin = useIsAdmin();
  const navigate = useNavigate();
  const jwt = tokenService.getLocalAccessToken();
  const isLogin = !!jwt;

  const [matches, setMatches] = useFetchState([], `/api/v1/matches/joinable`, jwt);
  const [alerts, setAlerts] = useState([]);
  const [message, setMessage] = useState(null);
  const [visible, setVisible] = useState(false);
  const [showCreateGame, setShowCreateGame] = useState(false);
  const [volume2, setVolume2] = useState(100);
  const [playerCounts, setPlayerCounts] = useState({});

  // --- Modal de creación de partida ---
  const handleCreateGameClick = () => {
    playClickSound(volume2 / 100);
    if (isLogin) {
      setShowCreateGame(true);
    } else {
      window.alert("You must be logged in to create a game.");
    }
  };

  const handleCloseCreateGameModal = () => {
    setShowCreateGame(false);
  };

  const handleStartGame = (settings) => {
    setShowCreateGame(false);
    navigate("/gameLobby", { state: { settings } });
  };

  // --- Modal para unirse con contraseña ---
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState(null);

  const handleJoinPrivateClick = (match) => {
    setSelectedMatch(match);
    setShowJoinModal(true);
  };

  const handleConfirmJoin = (password) => {
    if (!selectedMatch) return;
    fetch(`/api/v1/matches/${selectedMatch.id}/join`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt}`,
      },
      body: JSON.stringify({ password }),
    })
      .then((res) => {
        if (res.ok) {
          navigate(`/gameLobby/${selectedMatch.id}`);
        } else {
          alert("Incorrect password or access denied.");
        }
      })
      .catch((err) => console.error("Error joining private match:", err))
      .finally(() => {
        setShowJoinModal(false);
        setSelectedMatch(null);
      });
  };

  // --- Obtener número de jugadores ---
  useEffect(() => {
    if (matches.length > 0) {
      const fetchPlayerCounts = async () => {
        const counts = {};
        for (const m of matches) {
          try {
            const response = await fetch(`/api/v1/player-matches/countMatches/${m.id}`, {
              headers: {
                Authorization: `Bearer ${jwt}`,
              },
            });
            if (response.ok) {
              const count = await response.json();
              counts[m.id] = count;
            } else {
              counts[m.id] = 0;
            }
          } catch (error) {
            console.error(`Error fetching player count for match ${m.id}:`, error);
            counts[m.id] = 0;
          }
        }
        setPlayerCounts(counts);
      };
      fetchPlayerCounts();
    }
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
                        <button className="button-edit">
                          <Link
                            to={`/gameLobby/${m.id}`}
                            className="matches-link"
                          >
                            Join
                          </Link>
                        </button>
                        <button className="button-edit">
                          <Link
                            to={`/spectate/${m.id}`}
                            className="matches-link"
                          >
                            Spectate 👀
                          </Link>
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="button-edit"
                          onClick={() => handleJoinPrivateClick(m)}
                        >
                          Join
                        </button>
                        <button
                          className="button-edit"
                          onClick={() => navigate(`/spectate/${m.id}`)}
                        >
                          Spectate 👀
                        </button>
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
          volume={volume2}
        />
      )}
    </div>
  );
}
