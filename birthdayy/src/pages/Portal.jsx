import { motion } from "framer-motion";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import crackImg from "../assests/crack.png";
import "./../styles/portal.css";

export default function Portal() {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      navigate("/origin"); // goes to Origin page after 2.5s
    }, 2500);
  }, []);

  return (
    <div className="portal-container">
      {/* crack animation */}
      <motion.img
        src={crackImg}
        className="crack"
        initial={{ scale: 0, rotate: 0 }}
        animate={{ scale: 1.5, rotate: 10 }}
        transition={{ duration: 0.4 }}
      />

      {/* flash / shake */}
      <motion.div
        className="portal-container"
        animate={{ x: [0, -10, 10, -6, 6, 0] }}
        transition={{ duration: 0.4 }}
      ></motion.div>
    </div>
  );
}