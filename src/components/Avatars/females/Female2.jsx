import React from "react";
import { motion } from "framer-motion";

const Female2 = ({ className = "w-32 h-32", onClick }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    onClick={onClick}
    className={`relative overflow-hidden rounded-full border-4 border-white shadow-lg bg-purple-100 cursor-pointer ${className}`}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <circle cx="50" cy="50" r="50" fill="#f3e8ff" />
      {/* Buns (Back) */}
      <circle cx="20" cy="40" r="12" fill="#2d2a2e" />
      <circle cx="80" cy="40" r="12" fill="#2d2a2e" />
      {/* Shirt */}
      <path d="M15 100 Q 20 80 50 80 Q 80 80 85 100" fill="#a855f7" />
      {/* Face */}
      <path d="M28 45 V 58 Q 28 82 50 82 Q 72 82 72 58 V 45" fill="#ffedd5" />
      {/* Blush */}
      <circle cx="35" cy="65" r="3" fill="#fb7185" opacity="0.5" />
      <circle cx="65" cy="65" r="3" fill="#fb7185" opacity="0.5" />
      {/* Eyes (Winking) */}
      <circle cx="38" cy="55" r="2.5" fill="#1f2937" />
      <path
        d="M60 55 Q 64 52 68 55"
        stroke="#1f2937"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Smile */}
      <path
        d="M45 70 Q 50 73 55 70"
        stroke="#1f2937"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Hair Front */}
      <path d="M28 45 Q 50 25 72 45" fill="#2d2a2e" />
      <path d="M28 45 V 60 Q 35 55 28 45" fill="#2d2a2e" /> {/* Side strand */}
    </svg>
  </motion.div>
);
export default Female2;
