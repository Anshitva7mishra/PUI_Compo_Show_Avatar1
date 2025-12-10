import React from "react";
import { motion } from "framer-motion";

const Female3 = ({ className = "w-32 h-32", onClick }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    onClick={onClick}
    className={`relative overflow-hidden rounded-full border-4 border-white shadow-lg bg-orange-100 cursor-pointer ${className}`}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <circle cx="50" cy="50" r="50" fill="#ffedd5" />

      {/* Ponytail */}
      <path d="M65 30 Q 95 25 90 60 Q 85 80 70 85" fill="#78350f" />

      {/* Shirt */}
      <path d="M15 100 Q 20 80 50 80 Q 80 80 85 100" fill="#f97316" />

      {/* Face */}
      <path d="M28 45 V 58 Q 28 82 50 82 Q 72 82 72 58 V 45" fill="#fee2e2" />

      {/* Eyes */}
      <circle cx="38" cy="55" r="2.5" fill="#1f2937" />
      <circle cx="62" cy="55" r="2.5" fill="#1f2937" />

      {/* Smile */}
      <path
        d="M40 68 Q 50 75 60 68"
        stroke="#1f2937"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Hair Front + Headband */}
      <path d="M28 45 Q 50 25 72 45" fill="#78350f" />
      <path
        d="M26 38 Q 50 28 74 38"
        stroke="#facc15"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  </motion.div>
);
export default Female3;
