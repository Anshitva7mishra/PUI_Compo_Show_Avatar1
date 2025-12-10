import React from "react";
import { motion } from "framer-motion";

const Male5 = ({ className = "w-32 h-32", onClick }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    onClick={onClick}
    className={`relative overflow-hidden rounded-full border-4 border-white shadow-lg bg-red-100 cursor-pointer ${className}`}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <circle cx="50" cy="50" r="50" fill="#fee2e2" />
      {/* Shirt with Collar */}
      <path d="M15 100 Q 20 85 50 85 Q 80 85 85 100" fill="#ef4444" />
      <path d="M30 85 L 50 95 L 70 85 L 50 100 Z" fill="#dc2626" />{" "}
      {/* Collar */}
      {/* Face */}
      <path d="M28 45 V 58 Q 28 82 50 82 Q 72 82 72 58 V 45" fill="#ffedd5" />
      {/* Blush */}
      <circle cx="35" cy="62" r="3" fill="#f472b6" opacity="0.5" />
      <circle cx="65" cy="62" r="3" fill="#f472b6" opacity="0.5" />
      {/* Eyes */}
      <circle cx="38" cy="52" r="2.5" fill="#1f2937" />
      <circle cx="62" cy="52" r="2.5" fill="#1f2937" />
      {/* Smile */}
      <path
        d="M42 72 Q 50 75 58 72"
        stroke="#1f2937"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Stubble Beard (Dots) */}
      <g fill="#1f2937" opacity="0.4">
        <circle cx="40" cy="78" r="0.8" />
        <circle cx="45" cy="80" r="0.8" />
        <circle cx="50" cy="81" r="0.8" />
        <circle cx="55" cy="80" r="0.8" />
        <circle cx="60" cy="78" r="0.8" />
        <circle cx="35" cy="75" r="0.8" />
        <circle cx="65" cy="75" r="0.8" />
      </g>
      {/* Curly Hair */}
      <path
        d="M25 45 Q 20 30 30 25 Q 40 15 50 20 Q 60 15 70 25 Q 80 30 75 45 Q 80 55 72 60 C 72 60 50 35 28 60 Q 20 55 25 45"
        fill="#78350f"
      />
    </svg>
  </motion.div>
);
export default Male5;
