import React from "react";
import { Hero } from "../components/Hero";
import { Services } from "../components/Services";
import { HorizontalShowcase } from "../components/HorizontalShowcase";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { Projects } from "../components/Projects";
import { FAQ } from "../components/FAQ";
import { Contact } from "../components/Contact";

export function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <HorizontalShowcase />
      <WhyChooseUs />
      <Projects />
      <FAQ />
      <Contact />
    </>
  );
}
