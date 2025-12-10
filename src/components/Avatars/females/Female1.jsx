import React from "react";
import { motion } from "framer-motion";

const Female1 = ({ className = "w-32 h-32", onClick }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    onClick={onClick}
    className={`relative overflow-hidden rounded-full border-4 border-white shadow-lg bg-pink-100 cursor-pointer ${className}`}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full">
      {/* Background Circle */}
      <circle cx="50" cy="50" r="50" fill="#fce7f3" />
      {/* Hair Back */}
      <path
        d="M20 50 C 20 80 30 100 50 100 C 70 100 80 80 80 50"
        fill="#3f2e3e"
      />
      {/* Dress */}
      <path d="M20 100 Q 25 80 50 80 Q 75 80 80 100" fill="#ec4899" />
      {/* Face Shape (Softer Chin) */}
      <path d="M28 45 V 55 Q 28 82 50 82 Q 72 82 72 55 V 45" fill="#ffedd5" />
      {/* Blush */}
      <circle cx="35" cy="62" r="3" fill="#f472b6" opacity="0.6" />
      <circle cx="65" cy="62" r="3" fill="#f472b6" opacity="0.6" />
      {/* Eyes & Lashes */}
      <circle cx="38" cy="52" r="2.5" fill="#1f2937" />
      <circle cx="62" cy="52" r="2.5" fill="#1f2937" />
      <path
        d="M35 50 Q 33 48 32 46"
        stroke="#1f2937"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M65 50 Q 67 48 68 46"
        stroke="#1f2937"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Smile */}
      <path
        d="M42 68 Q 50 72 58 68"
        stroke="#1f2937"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Hair Front (Bangs) */}
      <path d="M28 45 C 28 20 40 15 50 15 C 60 15 72 20 72 45" fill="#3f2e3e" />
      <path d="M28 45 Q 25 60 22 55" fill="#3f2e3e" /> {/* Loose Strand L */}
      <path d="M72 45 Q 75 60 78 55" fill="#3f2e3e" /> {/* Loose Strand R */}
    </svg>
  </motion.div>
);
export default Female1;
