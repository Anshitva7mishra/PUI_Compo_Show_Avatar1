import React from "react";
import { motion } from "framer-motion";

const Male4 = ({ className = "w-32 h-32", onClick }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    onClick={onClick}
    className={`relative overflow-hidden rounded-full border-4 border-white shadow-lg bg-yellow-100 cursor-pointer ${className}`}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <circle cx="50" cy="50" r="50" fill="#fef9c3" />

      {/* Shirt */}
      <path d="M15 100 Q 20 80 50 80 Q 80 80 85 100" fill="#facc15" />

      {/* Face */}
      <path d="M28 45 V 58 Q 28 82 50 82 Q 72 82 72 58 V 45" fill="#ffedd5" />

      {/* Blush */}
      <circle cx="33" cy="62" r="3" fill="#f472b6" opacity="0.5" />
      <circle cx="67" cy="62" r="3" fill="#f472b6" opacity="0.5" />

      {/* Eyes */}
      <circle cx="38" cy="52" r="2.5" fill="#1f2937" />
      <circle cx="62" cy="52" r="2.5" fill="#1f2937" />

      {/* Mustache (Cute & Curled) */}
      <path
        d="M35 65 Q 45 60 50 65 Q 55 60 65 65 Q 70 68 65 70 Q 58 72 50 68 Q 42 72 35 70 Q 30 68 35 65"
        fill="#78350f"
      />

      {/* Hair (Side Part) */}
      <path d="M28 45 C 25 25 35 15 50 15 C 70 15 75 25 75 45" fill="#78350f" />
      <path d="M28 45 Q 50 30 75 40" fill="#78350f" />
    </svg>
  </motion.div>
);
export default Male4;
