import React from "react";
import { motion } from "framer-motion";

const Male1 = ({ className = "w-32 h-32", onClick }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    onClick={onClick}
    className={`relative overflow-hidden rounded-full border-4 border-white shadow-lg bg-blue-100 cursor-pointer ${className}`}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <circle cx="50" cy="50" r="50" fill="#dbeafe" />

      {/* Shirt */}
      <path d="M15 100 Q 20 85 50 85 Q 80 85 85 100" fill="#60a5fa" />

      {/* Face Shape */}
      <path d="M28 45 V 55 Q 28 82 50 82 Q 72 82 72 55 V 45" fill="#ffedd5" />

      {/* Blush */}
      <circle cx="35" cy="62" r="3" fill="#f472b6" opacity="0.5" />
      <circle cx="65" cy="62" r="3" fill="#f472b6" opacity="0.5" />

      {/* Eyes */}
      <circle cx="38" cy="52" r="2.5" fill="#1f2937" />
      <circle cx="62" cy="52" r="2.5" fill="#1f2937" />

      {/* Beard (Soft & Fluffy) */}
      <path
        d="M28 55 Q 28 85 50 85 Q 72 85 72 55 Q 72 65 65 72 Q 50 80 35 72 Q 28 65 28 55"
        fill="#78350f"
      />

      {/* Glasses */}
      <g stroke="#1e293b" strokeWidth="2" fill="rgba(255,255,255,0.2)">
        <circle cx="38" cy="52" r="8" />
        <circle cx="62" cy="52" r="8" />
        <path d="M46 52 H 54" />
      </g>

      {/* Beanie (Rounded) */}
      <path d="M25 42 C 25 15 40 10 50 10 C 60 10 75 15 75 42" fill="#1e3a8a" />
      <path
        d="M25 42 Q 50 50 75 42"
        fill="#1e3a8a"
        stroke="#1e293b"
        strokeWidth="2"
      />
    </svg>
  </motion.div>
);
export default Male1;
