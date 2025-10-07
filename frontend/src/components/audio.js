import React, { useEffect, useRef } from "react";

const AudioPlayer = ({ src, volume }) => {
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  useEffect(() => {
    const playAudio = () => {
      if (audioRef.current) {
        audioRef.current.muted = false;
        audioRef.current.play().catch((err) => {
          console.warn("No se pudo reproducir automáticamente:", err);
        });
      }
      window.removeEventListener("click", playAudio);
    };

    window.addEventListener("click", playAudio);

    return () => window.removeEventListener("click", playAudio);
  }, []);

  return (
    <audio ref={audioRef} src={src} loop />
  );
};

export default AudioPlayer;

