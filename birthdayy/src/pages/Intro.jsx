import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import bg from "../assests/nyc.jpg";
import crackImg from "../assests/crack.png";
import spidermanSound from "../assests/spiderman.mp3";
import crackSound from "../assests/crack.mp3";
import "./../styles/intro.css";

export default function Intro() {
  const navigate = useNavigate();

  const text1 = "In a city full of billions...";
  const text2 = "there’s one person worth celebrating today.";

  const [display, setDisplay] = useState("");
  const [showButton, setShowButton] = useState(false);
  const [showCrack, setShowCrack] = useState(false);

  // 🔊 Audio refs
  const bgAudioRef = useRef(null);
  const crackAudioRef = useRef(null);

  // 🔓 Unlock audio on first click anywhere
  useEffect(() => {
    const unlockAudio = () => {
      if (bgAudioRef.current) {
        bgAudioRef.current.volume = 0.5;
        bgAudioRef.current.play().catch(() => {});
      }
      window.removeEventListener("click", unlockAudio);
    };

    window.addEventListener("click", unlockAudio);

    return () => window.removeEventListener("click", unlockAudio);
  }, []);

  // ✍️ Typing animation
  useEffect(() => {
    let i = 0;

    const type1 = setInterval(() => {
      setDisplay(text1.slice(0, i));
      i++;

      if (i > text1.length) {
        clearInterval(type1);

        setTimeout(() => {
          setDisplay("");

          let j = 0;

          const type2 = setInterval(() => {
            setDisplay(text2.slice(0, j));
            j++;

            if (j > text2.length) {
              clearInterval(type2);

              setTimeout(() => {
                setDisplay("");

                setTimeout(() => {
                  setShowButton(true);
                }, 2000);
              }, 1200);
            }
          }, 40);
        }, 1200);
      }
    }, 40);

    return () => clearInterval(type1);
  }, []);

  // 🔥 Button click
  const handleEnter = () => {
    setShowCrack(true);

    // 🔊 Play crack sound
    if (crackAudioRef.current) {
      crackAudioRef.current.volume = 0.8;
      crackAudioRef.current.play().catch(() => {});
    }

    setTimeout(() => {
      navigate("/origin"); // make sure route is lowercase
    }, 800);
  };

  return (
    <motion.div
      className="intro-container"
      style={{ backgroundImage: `url(${bg})` }}
      animate={showCrack ? { x: [0, -10, 10, -6, 6, 0] } : {}}
      transition={{ duration: 0.4 }}
    >
      {/* 🔊 AUDIO ELEMENTS */}
      <audio ref={bgAudioRef} src={spidermanSound} loop />
      <audio ref={crackAudioRef} src={crackSound} />

      <div className="overlay"></div>

      <div className="content">
        <h2 className="line">{display}</h2>

        {showButton && (
          <button className="enter-btn" onClick={handleEnter}>
            ENTER THE SPIDER-VERSE
          </button>
        )}
      </div>

      {/* 💥 Crack animation */}
      {showCrack && (
        <motion.img
          src={crackImg}
          className="crack"
          initial={{ opacity: 0, scale: 1.5 }}
          animate={{ opacity: 1, scale: 6.0, rotate: 3 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.div>
  );
}