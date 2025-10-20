import { Link, useNavigate } from "react-router-dom";
import tokenService from "../services/token.service";
import useFetchState from "../util/useFetchState";
import deleteFromList from "../util/deleteFromList";
import { useState } from "react";
import CreateGameModal from "../components/createGameModal";
import jwtDecode from "jwt-decode";
import '../static/css/achievements/achievements.css';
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

  return (
    <div className="achievement-page-container">
      <h1 className="achievement-title">Matches</h1>

      <button className="button-create" onClick={handleCreateGameClick}>
        Create Game
      </button>

      <div className="achievement-table-container">
        <table className="achievement-table">
          <thead>
            <tr>
              <th className="achievement-header">Name</th>
              <th className="achievement-header">Private</th>
              <th className="achievement-header">Players</th>
            </tr>
          </thead>
          <tbody className="achievement-row">
            {/* Ejemplo de renderizado (puedes adaptarlo según tus datos reales) */}
            {matches.map((m) => (
              <tr key={m.id}>
                <td className="achievement-cell">{m.name}</td>
                <td className="achievement-cell">{m.password === null ? "Public" : "Private"}</td>
                <td className="achievement-cell">{m.maxPlayers}</td>
                <td className="achievement-cell">
                    <div className="achievement-action-buttons">
                      <button className="button-edit">
                        <Link
                          to={`/gameLobby/${m.id}`}
                          className="achievement-link"
                        >
                          Join
                        </Link>
                      </button>
                    </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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