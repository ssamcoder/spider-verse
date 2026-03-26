import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import babyPic from "../assests/baby.jpeg"; 
import back from "../assests/back.jpg"; 
import avengeSound from "../assests/avenge.mp3"; // ✅ import sound
import "./../styles/intro.css";

export default function Origin() {
  const navigate = useNavigate();

  const lines = [
    "19 years ago…",
    "In a world not ready…",
    "A hero was born.",
    "Not bitten by a spider…",
    "But chosen by something greater."
  ];

  const [currentLine, setCurrentLine] = useState(0);
  const [showButton, setShowButton] = useState(false);

  // 🔊 audio ref
  const audioRef = useRef(null);

  // 🔓 play audio on first interaction (browser safe)
  useEffect(() => {
    const unlockAudio = () => {
      if (audioRef.current) {
        audioRef.current.volume = 0.5;
        audioRef.current.play().catch(() => {});
      }
      window.removeEventListener("click", unlockAudio);
    };

    window.addEventListener("click", unlockAudio);

    return () => window.removeEventListener("click", unlockAudio);
  }, []);

  // ✍️ text flow
  useEffect(() => {
    if (currentLine < lines.length) {
      const timeout = setTimeout(() => {
        setCurrentLine(prev => prev + 1);
      }, 2500);

      return () => clearTimeout(timeout);
    } else {
      setTimeout(() => setShowButton(true), 800);
    }
  }, [currentLine]);

  const handleNext = () => {
    navigate("/growing-hero");
  };

  return (
    <div
      className="origin-container"
      style={{
        height: "100vh",
        width: "100%",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url(${back})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* 🔊 AUDIO */}
      <audio ref={audioRef} src={avengeSound} loop />

      {/* Baby Picture */}
      <motion.img
        src={babyPic}
        alt="baby"
        style={{
          width: "35%",         
          maxWidth: "400px",
          border: "6px solid black",
          borderRadius: "8px",
          zIndex: 2,
        }}
        initial={{ scale: 0.8, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />

      {/* Text panel */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          right: "3%",
          width: "30%",
          zIndex: 3,
        }}
      >
        <AnimatePresence>
          {currentLine < lines.length && (
            <motion.div
              key={currentLine}
              style={{
                backgroundColor: "black",
                padding: "12px 16px",
                borderRadius: "8px",
                fontFamily: "'Bangers', cursive",
                fontSize: "1.4rem",
                color: "white",
                textAlign: "center",
                letterSpacing: "1px",
                boxShadow: "0 0 10px rgba(0,0,0,0.8)",
              }}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.8 }}
            >
              {lines[currentLine]}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Button */}
      {showButton && (
        <button
          className="enter-btn"
          onClick={handleNext}
          style={{
            position: "absolute",
            top: "75%",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          Continue the Journey
        </button>
      )}
    </div>
  );
}