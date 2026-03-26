import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import back from "../assests/back.jpg";
import grow1 from "../assests/grow1.jpeg";
import grow2 from "../assests/grow2.jpeg";
import grow3 from "../assests/grow3.jpeg";
import avengerSound from "../assests/avenger.mp3"; // ✅ sound

export default function GrowingHero() {
  const navigate = useNavigate();

  const sequence = [
    { pic: grow1, line: "He lived like everyone else…" },
    { pic: grow2, line: "But he was never… ordinary." },
    { pic: grow3, line: "Each moment shaped his journey." },
  ];

  const [visibleCount, setVisibleCount] = useState(0);
  const [showButton, setShowButton] = useState(false);

  // 🔊 audio ref
  const audioRef = useRef(null);

  // 🔓 unlock + play audio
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

  // ⏳ sequence timing
  useEffect(() => {
    if (visibleCount < sequence.length) {
      const timer = setTimeout(() => {
        setVisibleCount(prev => prev + 1);
      }, 2000);

      return () => clearTimeout(timer);
    } else {
      const btnTimer = setTimeout(() => setShowButton(true), 500);
      return () => clearTimeout(btnTimer);
    }
  }, [visibleCount]);

  return (
    <div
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
        flexDirection: "column",
      }}
    >
      {/* 🔊 AUDIO */}
      <audio ref={audioRef} src={avengerSound} loop />

      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.85))",
          zIndex: 1,
        }}
      />

      {/* Horizontal pics */}
      <div
        style={{
          display: "flex",
          gap: "40px",
          justifyContent: "center",
          alignItems: "flex-start",
          zIndex: 2,
        }}
      >
        {sequence.slice(0, visibleCount).map((item, idx) => (
          <div
            key={idx}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <motion.img
              src={item.pic}
              alt={`hero ${idx + 1}`}
              style={{
                width: "250px",
                height: "250px",
                objectFit: "cover",
                border: "6px solid black",
                borderRadius: "8px",
                boxShadow: "0 0 15px white",
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              whileHover={{ scale: 1.05 }}
            />

            {visibleCount > idx && (
              <motion.div
                style={{
                  backgroundColor: "black",
                  padding: "10px 14px",
                  borderRadius: "6px",
                  fontFamily: "'Bangers', cursive",
                  fontSize: "1.6rem",
                  color: "#ff2d2d",
                  WebkitTextStroke: "1px black",
                  textShadow: "0 0 6px rgba(255,0,0,0.5)",
                  textAlign: "center",
                  maxWidth: "250px",
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {item.line}
              </motion.div>
            )}
          </div>
        ))}
      </div>

      {/* Button */}
      {showButton && (
        <motion.button
          className="enter-btn"
          onClick={() => navigate("/power-reveal")}
          style={{
            position: "absolute",
            top: "80%",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 3,
            fontFamily: "'Bangers', cursive",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Continue the Journey
        </motion.button>
      )}
    </div>
  );
}