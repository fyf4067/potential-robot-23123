import React from "react";
import { useNavigate } from "react-router-dom";
import "../static/css/mainMenu/mainMenu.css";
import "../static/css/home/home.css";
import { playClickSound } from "../components/audio";
const MainMenu = ({volume2}) => {
  const navigate = useNavigate();

  return (
    <div className="main-menu-background">
      <div className="main-menu-container">
        <h1 className="main-menu-title no-select">UPSTREAM</h1>
        <div className="main-menu-options">
          <button
            className="main-menu-btn no-select"
            onClick={() => {playClickSound(volume2 / 100); navigate("/create-game")}}
          >
            Create Game
          </button>
          <button
            className="main-menu-btn no-select"
            onClick={() => {playClickSound(volume2 / 100); navigate("/join-game")}}
          >
            Join Game
          </button>
          <button
            className="main-menu-btn no-select"
            onClick={() => {playClickSound(volume2 / 100); navigate("/spectate-game")}}
          >
            Spectate Game
          </button>
          <button
            className="main-menu-btn no-select"
            onClick={() => {playClickSound(volume2 / 100); navigate("/achievements")}}
          >
            Achievements
          </button>
        </div>
      </div>
    </div>
  );
};

export default MainMenu;