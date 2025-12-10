import React from "react";
import { motion } from "framer-motion";

const Female4 = ({ className = "w-32 h-32", onClick }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    onClick={onClick}
    className={`relative overflow-hidden rounded-full border-4 border-white shadow-lg bg-teal-100 cursor-pointer ${className}`}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <circle cx="50" cy="50" r="50" fill="#ccfbf1" />

      {/* Dress */}
      <path d="M10 100 V 90 Q 50 85 90 90 V 100" fill="#0d9488" />

      {/* Hijab Base */}
      <path
        d="M20 50 Q 20 15 50 15 Q 80 15 80 50 V 75 Q 80 95 50 95 Q 20 95 20 75 Z"
        fill="#14b8a6"
      />

      {/* Face Cutout */}
      <path
        d="M30 45 V 55 Q 30 75 50 75 Q 70 75 70 55 V 45 Q 70 35 50 35 Q 30 35 30 45"
        fill="#ffedd5"
      />

      {/* Eyes */}
      <circle cx="40" cy="52" r="2.5" fill="#1f2937" />
      <circle cx="60" cy="52" r="2.5" fill="#1f2937" />
      <path d="M37 50 L 35 48" stroke="#1f2937" strokeWidth="1.5" />
      <path d="M63 50 L 65 48" stroke="#1f2937" strokeWidth="1.5" />

      {/* Smile */}
      <path
        d="M42 65 Q 50 68 58 65"
        stroke="#1f2937"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Hijab Fold */}
      <path
        d="M20 75 Q 50 85 80 75"
        stroke="#0f766e"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  </motion.div>
);
export default Female4;
