import React from "react";
import { motion } from "framer-motion";

const Female5 = ({ className = "w-32 h-32", onClick }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    onClick={onClick}
    className={`relative overflow-hidden rounded-full border-4 border-white shadow-lg bg-blue-100 cursor-pointer ${className}`}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <circle cx="50" cy="50" r="50" fill="#dbeafe" />

      {/* Shirt */}
      <path d="M15 100 Q 20 80 50 80 Q 80 80 85 100" fill="#3b82f6" />

      {/* Hair Back */}
      <path d="M20 50 V 75 Q 50 85 80 75 V 50" fill="#111827" />

      {/* Face */}
      <path d="M28 45 V 58 Q 28 82 50 82 Q 72 82 72 58 V 45" fill="#ffedd5" />

      {/* Eyes */}
      <circle cx="38" cy="55" r="2.5" fill="#1f2937" />
      <circle cx="62" cy="55" r="2.5" fill="#1f2937" />

      {/* Glasses */}
      <g stroke="#ef4444" strokeWidth="2.5" fill="rgba(255,255,255,0.3)">
        <circle cx="38" cy="55" r="8" />
        <circle cx="62" cy="55" r="8" />
        <path d="M46 55 H 54" strokeWidth="2" />
      </g>

      {/* Smile */}
      <path
        d="M42 72 Q 50 75 58 72"
        stroke="#1f2937"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Hair Bangs */}
      <path d="M28 45 Q 50 30 72 45" fill="#111827" />
    </svg>
  </motion.div>
);
export default Female5;
