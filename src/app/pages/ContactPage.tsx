import { motion } from "motion/react";
import { Contact } from "../components/Contact";
import { FAQ } from "../components/FAQ";

export function ContactPage() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5 }}
      className="pt-24 md:pt-32"
    >
      <Contact />
      <FAQ />
    </motion.div>
  );
}
