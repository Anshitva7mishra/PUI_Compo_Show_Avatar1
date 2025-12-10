import { motion } from "framer-motion";

const ActiveBorder = ({ children }) => {
  return (
    <div className="relative p-1.5 rounded-full">
      <motion.div
        className="absolute inset-0 rounded-full bg-linear-to-tr from-pink-500 via-purple-500 to-blue-500"
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        style={{ filter: "blur(4px)" }}
      />

      <div className="absolute inset-[3px] rounded-full bg-white z-0" />

      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default ActiveBorder;
