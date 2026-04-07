import React from "react";
import { motion } from "motion/react";
import { Hero } from "../components/Hero";
import { Services } from "../components/Services";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { HorizontalScroll } from "../components/HorizontalScroll";
import { About } from "../components/About";
import { FAQ } from "../components/FAQ";

export function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <Services />
      <About />
      <WhyChooseUs />
      <HorizontalScroll />
      <FAQ />
    </motion.div>
  );
}