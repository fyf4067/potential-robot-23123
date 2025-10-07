import React, { useEffect } from "react";
import "../static/css/admin/adminPage.css";
import { playClickSound } from "../components/audio";

const Ajustes = ({ volume, setVolume, visible, setVisible }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setVisible(true);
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
        <h2>Ajustes</h2>
        <label htmlFor="volume-slider" style={{ marginBottom: "1rem" }}>
          Volumen: {volume}
        </label>
        <input
          id="volume-slider"
          type="range"
          min={0}
          max={100}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          style={{ width: "200px" }}
        />
        <button
          onClick={() => { playClickSound(); handleClose(); }}
          style={{
            marginTop: "2rem",
            padding: "0.5rem 1.5rem",
            borderRadius: "5px",
            border: "none",
            background: "#23c483",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};

export default Ajustes;