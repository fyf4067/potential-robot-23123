import React, { useEffect } from "react";
import "../static/css/admin/adminPage.css";
import { playClickSound } from "../components/audio";

const Ajustes = ({ volume, setVolume, volume2, setVolume2, visible, setVisible }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setVisible((v) => !v);
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [setVisible]);

  const handleClose = () => setVisible(false);

  return (
    <div
      style={{
        display: visible ? "flex" : "none",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "2rem",
          borderRadius: "10px",
          minWidth: "300px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <h2>Settings</h2>
        <div className="music">
          <label htmlFor="volume-slider" style={{ marginBottom: "1rem" }}>
            Music: 
          </label>
          <input
            id="volume-slider"
            type="range"
            min={0}
            max={100}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="custom-slider"
          />
          {volume}
        </div>
        <div className="effects">
          <label htmlFor="volume-slider" style={{ marginBottom: "1rem" }}>
            Effects: 
          </label>

          <input
            id="volume-slider2"
            type="range"
            min={0}
            max={100}
            value={volume2}
            onChange={(e) => setVolume2(Number(e.target.value))}
            className="custom-slider"
          />
          {volume2}
        </div>
        <button
          onClick={() => { playClickSound(volume2 / 100); handleClose(); }}
          style={{
            marginTop: "2rem",
            padding: "0.5rem 1.5rem",
            borderRadius: "5px",
            border: "none",
            background: "#488ecbff",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default Ajustes;