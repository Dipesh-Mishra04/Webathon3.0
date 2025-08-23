"use client";
import React, { useEffect } from "react";
import { motion } from "framer-motion";

const Loader = ({ onDone }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onDone) onDone(); // trigger when done
    }, 2000); // 2s loading fake timeout
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-black flex items-center justify-center z-50">
      <motion.div
        className="w-16 h-16 border-4 border-t-transparent border-white rounded-full"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      />
      <span className="text-white text-xl ml-4">Loading...</span>
    </div>
  );
};

export default Loader;
