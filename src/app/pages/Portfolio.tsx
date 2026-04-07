import React from "react";
import { motion } from "motion/react";
import { Projects } from "../components/Projects";

export function Portfolio() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5 }}
      className="pt-24 md:pt-32"
    >
      <Projects />
    </motion.div>
  );
}
