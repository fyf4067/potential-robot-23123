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

  return <audio ref={audioRef} src={src} loop />;
};


export const playClickSound = (volume = 0.2) => {
  const audio = new Audio("http://localhost:8080/audio/click.mp3");
  audio.volume = Math.min(Math.max(volume, 0), 1);
  audio.muted = false;
  audio.currentTime = 0;
  audio.play().catch((err) => {
    console.warn("No se pudo reproducir el sonido:", err);
  });
};




export { AudioPlayer };
