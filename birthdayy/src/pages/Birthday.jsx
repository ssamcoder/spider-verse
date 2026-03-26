import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import cakeImg from "../assests/cake.png"; 
import back3 from "../assests/back3.jpg"; 
import meowSoundFile from "../assests/meow.mp3"; 
import "./../styles/intro.css";

export default function Birthday() {
  const [blow, setBlow] = useState(false);

  // Play meow sound immediately on page load
  useEffect(() => {
    const audio = new Audio(meowSoundFile);
    audio.play().catch(err => console.log("Audio play error:", err));
  }, []);

  const handleBlow = () => {
    setBlow(true);
    // Later: you can add a different sound here for the button press
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        backgroundImage: `url(${back3})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* HAPPY BIRTHDAY animated */}
      <motion.div
        style={{
          fontFamily: "'Bangers', cursive",
          color: "#ff2d2d",
          fontSize: "4rem",
          textShadow: "0 0 15px white",
          marginBottom: "40px",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        HAPPY BIRTHDAY
      </motion.div>

      {/* Cake */}
      <motion.img
        src={cakeImg}
        alt="cake"
        style={{
          width: "300px",
          height: "300px",
          objectFit: "contain",
          zIndex: 2,
        }}
        initial={{ scale: 0, rotate: 0 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1 }}
      />

      {/* Candle flames */}
      <AnimatePresence>
        {!blow && (
          <motion.div
            style={{
              position: "absolute",
              top: "calc(50% - 120px)",
              width: "25px",
              height: "50px",
              background: "orange",
              borderRadius: "50%",
              boxShadow: "0 0 25px orange",
              zIndex: 3,
            }}
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 0.5 }}
            exit={{ opacity: 0, scale: 0, transition: { duration: 0.5 } }}
          />
        )}
      </AnimatePresence>

      {/* Button */}
      {!blow && (
        <button
          className="enter-btn"
          onClick={handleBlow}
          style={{ marginTop: "50px" }}
        >
          We celebrate him today
        </button>
      )}
    </div>
  );
}