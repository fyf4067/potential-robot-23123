import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import "../static/css/mainMenu/mainMenu.css";
import CreateGameModal from "../components/createGameModal";
import "../static/css/home/home.css";
import { playClickSound } from "../components/audio";
import { useIsLogin } from "../hooks/useIsLogin";

const MainMenu = ({volume2}) => {
  const isLogin = useIsLogin();
  const navigate = useNavigate();
  const [showCreateGame, setShowCreateGame] = useState(false);

  const handleCreateGameClick = () => {
    playClickSound(volume2 / 100);
    isLogin ? setShowCreateGame(true) : window.alert("You must be logged in to create a game.");
  };

  const handleCloseCreateGameModal = () => {
    setShowCreateGame(false);
  };

  const handleStartGame = (settings) => {
    setShowCreateGame(false);
    navigate("/gameLobby", { state: { settings } });
  };

  return (
    <div className="main-menu-background">
      <div className="main-menu-container">
        <h1 className="main-menu-title no-select">UPSTREAM</h1>
        <div className="main-menu-options">
          <button
            className="main-menu-btn no-select"
            onClick={handleCreateGameClick}
          >
            Create Game
          </button>
          <button
            className="main-menu-btn no-select"
            onClick={() => {playClickSound(volume2 / 100); isLogin ? navigate("/joinableMatches") : window.alert("You must be logged in to join a game.");}}
          >
            Join Game
          </button>
          <button
            className="main-menu-btn no-select"
            onClick={() => {playClickSound(volume2 / 100); isLogin ? navigate("/spectate-game") : window.alert("You must be logged in to spectate a game.");}}
          >
            Spectate Game
          </button>
          <button
            className="main-menu-btn no-select"
            onClick={() => {playClickSound(volume2 / 100); isLogin ? navigate("/achievements") : window.alert("You must be logged in to view achievements.");}}
          >
            Achievements
          </button>
        </div>
        {showCreateGame && (
          <CreateGameModal
            onClose={handleCloseCreateGameModal}
            onStart={handleStartGame}
            volume={volume2}
          />
        )}
      </div>
    </div>
  );
};

export default MainMenu;