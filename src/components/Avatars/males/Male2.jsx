import React from "react";
import { motion } from "framer-motion";

const Male2 = ({ className = "w-32 h-32", onClick }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    onClick={onClick}
    className={`relative overflow-hidden rounded-full border-4 border-white shadow-lg bg-gray-100 cursor-pointer ${className}`}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <circle cx="50" cy="50" r="50" fill="#f3f4f6" />

      {/* Suit Jacket */}
      <path d="M15 100 Q 20 80 50 80 Q 80 80 85 100" fill="#9ca3af" />
      {/* Shirt V-neck area */}
      <path d="M35 80 L 50 95 L 65 80" fill="white" />
      {/* Tie (Rounded) */}
      <path d="M45 80 Q 50 85 55 80 L 52 95 Q 50 100 48 95 Z" fill="#ef4444" />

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

      {/* Hair (Neat & Soft) */}
      <path d="M28 45 C 25 20 40 15 50 15 C 65 15 75 25 72 45" fill="#4b5563" />
      <path d="M28 45 Q 50 35 72 40" fill="#4b5563" />
    </svg>
  </motion.div>
);
export default Male2;
