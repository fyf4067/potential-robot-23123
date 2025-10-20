import React, { useState, useRef } from "react";
import "../static/css/createGameModal/createGameModal.css";
import { playClickSound } from "./audio";
import { createGameFormInputs } from "./form/createGameFormInputs";
import FormGenerator from "./formGenerator/formGenerator";

const CreateGameModal = ({ onClose, onStart, volume }) => {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const createMatchFormRef = useRef(null);

  async function handleSubmit({ values }) {
    playClickSound?.(volume);

    const numPlayers = Number(values.numPlayers);

    if (
      Number.isNaN(numPlayers) ||
      numPlayers < 2 ||
      numPlayers > 5
    ) {
      setError("The number of players must be between 2 and 5.");
      return;
    }

    const reqBody = {
      name: values.roomName?.trim(),
      password: values.password?.trim() || null,
      maxPlayers: parseInt(values.numPlayers, 10),
    };

    setMessage(null);

    await fetch("/api/v1/matches", {
      headers: { "Content-Type": "application/json" },
      method: "POST",
      body: JSON.stringify(reqBody),
    })
      .then(function (response) {
        if (response.status === 200 || response.status === 201)
          return response.json();
        else return Promise.reject("Invalid match creation attempt");
      })
      .then(function (data) {
        console.log("Match creado:", data);

        onStart?.({
          roomName: reqBody.name,
          password: reqBody.password,
          numPlayers: reqBody.maxPlayers,
          serverData: data,
        });

        window.location.href = "/matches";
      })
      .catch((error) => {
        setMessage(error);
      });
  }

  return (
    /*<div className="modal-overlay">
      <div className="modal-content">
        <h2 className="modal-title">Create Game</h2>
        <form onSubmit={(e) => {
          e.preventDefault();
          handleSubmit({
            values: {
              name: roomName,
              password: password,
              maxPlayers: numPlayers,
            },
          });
        }}>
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

          <div className="modal-field">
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

          <div className="modal-buttons">
            <button className="modal-btn primary" onClick={handleCreate}>
              Create
            </button>
            <button className="modal-btn secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );*/
      <div className="modal-overlay">
  <div className="modal-content">
    <h2 className="modal-title">Create Game</h2>

    <form
      onSubmit={(e) => {
        e.preventDefault();
      }}
    >
      <FormGenerator
        ref={createMatchFormRef}
        inputs={createGameFormInputs}
        onSubmit={handleSubmit}
        numberOfColumns={1}
        listenEnterKey
        renderButton={false}
      />

      {/* Muestra feedback de error/mensaje */}
      {error && <p className="modal-error">{error}</p>}
      {message && <p className="modal-error">{message}</p>}

          <div className="modal-buttons">    
            { 
             <button
              type="button"
              className="modal-btn primary"
              onClick={() => createMatchFormRef.current?.submitForm()}
            >
              Create
            </button>
            }      
            <button
              type="button"
              className="modal-btn secondary"
              onClick={() => {
                playClickSound?.(volume);
                onClose?.();
              }}
            >
            
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateGameModal;