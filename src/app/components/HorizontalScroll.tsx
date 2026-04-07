import React, { useRef } from "react";
import { motion } from "motion/react";

const techStack = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Framework" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Node.js", category: "Backend" },
  { name: "MongoDB", category: "Database" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Firebase", category: "Backend" },
  { name: "AWS", category: "Hosting" },
  { name: "Vercel", category: "Deployment" },
];

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description: "We understand your business goals and target audience",
  },
  {
    number: "02",
    title: "Design",
    description: "Create wireframes and visual designs for approval",
  },
  {
    number: "03",
    title: "Development",
    description: "Build your website with clean, efficient code",
  },
  {
    number: "04",
    title: "Testing",
    description: "Rigorous testing across devices and browsers",
  },
  {
    number: "05",
    title: "Launch",
    description: "Deploy your website and monitor performance",
  },
  {
    number: "06",
    title: "Support",
    description: "Ongoing maintenance and updates as needed",
  },
];

export function HorizontalScroll() {
  const techRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);

  const scrollLeft = (ref: React.RefObject<HTMLDivElement | null>, amount: number) => {
    ref.current?.scrollBy({ left: -amount, behavior: "smooth" });
  };
  
  const scrollRight = (ref: React.RefObject<HTMLDivElement | null>, amount: number) => {
    ref.current?.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section className="py-16 md:py-24 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tech Stack Section */}
        <div className="mb-16 md:mb-24 relative">
          <div className="max-w-3xl mx-auto text-center mb-8 md:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Technologies We Use
            </h2>
            <p className="text-lg text-foreground/80">
              Modern, reliable tools to build your digital products
            </p>
          </div>

          <div
            ref={techRef}
            className="flex gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory scrollbar-hide"
          >
            {techStack.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex-shrink-0 snap-center"
              >
                <div className="w-48 h-32 bg-card border-2 border-border rounded-xl p-6 flex flex-col justify-center items-center hover:border-primary hover:shadow-lg transition-all">
                  <div className="text-2xl font-bold text-primary mb-2">
                    {tech.name}
                  </div>
                  <div className="text-sm text-foreground/60">{tech.category}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Scroll Buttons Below Tech Cards */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              onClick={() => scrollLeft(techRef, 300)}
              className="px-4 py-2 "
            >
              ←
            </button>
            <button
              onClick={() => scrollRight(techRef, 300)}
              className="px-4 py-2 "
            >
              →
            </button>
          </div>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          <div className="max-w-3xl mx-auto text-center mb-8 md:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Our Process
            </h2>
            <p className="text-lg text-foreground/80">
              A proven approach to deliver exceptional results
            </p>
          </div>

          <div
            ref={processRef}
            className="flex gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory scrollbar-hide"
          >
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex-shrink-0 snap-center"
              >
                <div className="w-72 bg-card border-2 border-border rounded-2xl p-6 hover:border-primary hover:shadow-xl transition-all">
                  <div className="text-6xl font-bold text-primary/20 mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Scroll Buttons with Text Below Process */}
          <div className="flex items-center justify-center gap-4 mt-4 text-sm text-foreground/50">
            <button
              onClick={() => scrollLeft(processRef, 300)}
              className="px-4 py-2 "
            >
              ←
            </button>
            <span>Scroll to explore</span>
            <button
              onClick={() => scrollRight(processRef, 300)}
              className="px-4 py-2 "
            >
              →
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
}
