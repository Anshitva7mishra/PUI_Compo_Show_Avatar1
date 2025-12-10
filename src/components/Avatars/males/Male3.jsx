import React from "react";
import { motion } from "framer-motion";

const Male3 = ({ className = "w-32 h-32", onClick }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    onClick={onClick}
    className={`relative overflow-hidden rounded-full border-4 border-white shadow-lg bg-green-100 cursor-pointer ${className}`}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <circle cx="50" cy="50" r="50" fill="#dcfce7" />

      {/* T-Shirt */}
      <path d="M15 100 Q 20 80 50 80 Q 80 80 85 100" fill="#4ade80" />

      {/* Face */}
      <path d="M28 45 V 58 Q 28 82 50 82 Q 72 82 72 58 V 45" fill="#ffedd5" />

      {/* Blush */}
      <circle cx="35" cy="65" r="3" fill="#f472b6" opacity="0.5" />
      <circle cx="65" cy="65" r="3" fill="#f472b6" opacity="0.5" />

      {/* Eyes */}
      <circle cx="38" cy="55" r="2.5" fill="#1f2937" />
      <circle cx="62" cy="55" r="2.5" fill="#1f2937" />

      {/* Smile */}
      <path
        d="M42 72 Q 50 75 58 72"
        stroke="#1f2937"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Hair (Soft Spikes) */}
      <path
        d="M25 40 Q 30 25 35 35 Q 45 15 55 35 Q 65 20 75 40 Q 80 45 72 50 L 28 50 Q 20 45 25 40"
        fill="#a16207"
      />
    </svg>
  </motion.div>
);
export default Male3;
