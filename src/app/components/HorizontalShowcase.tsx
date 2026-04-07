import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const portfolioItems = [
  {
    title: "E-Commerce Excellence",
    description: "Modern online store with seamless checkout",
    image: "https://images.unsplash.com/photo-1750056393300-102f7c4b8bc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwcHJvZHVjdCUyMGRlc2lnbiUyMG1vY2t1cHxlbnwxfHx8fDE3NzMwNDQ2ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tag: "E-Commerce",
  },
  {
    title: "School Portal",
    description: "Complete management system for educational institutions",
    image: "https://images.unsplash.com/photo-1680016661694-1cd3faf31c3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGVzaWduJTIwd2lyZWZyYW1lfGVufDF8fHx8MTc3Mjk1MDExMHww&ixlib=rb-4.1.0&q=80&w=1080",
    tag: "Education",
  },
  {
    title: "Restaurant Website",
    description: "Beautiful menu showcase with online ordering",
    image: "https://images.unsplash.com/photo-1630442923896-244dd3717b35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NzI5NzcyNzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tag: "Hospitality",
  },
  {
    title: "Real Estate Platform",
    description: "Property listings with advanced search features",
    image: "https://images.unsplash.com/photo-1728933102332-a4f1a281a621?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwdGVhbSUyMGNvbGxhYm9yYXRpb24lMjBvZmZpY2V8ZW58MXx8fHwxNzczMDMwNDU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    tag: "Real Estate",
  },
  {
    title: "Church Website",
    description: "Community platform with event management",
    image: "https://images.unsplash.com/photo-1514063364532-5abd25e38290?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMHN0YXJ0dXB8ZW58MXx8fHwxNzczMDAzMjM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    tag: "Non-Profit",
  },
  {
    title: "Healthcare Portal",
    description: "Patient management and appointment booking",
    image: "https://images.unsplash.com/photo-1759884247173-3db27f7fafef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXZlbG9wbWVudCUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzMwMTY5MTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tag: "Healthcare",
  },
];

export function HorizontalShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section ref={containerRef} className="py-16 md:py-24 overflow-hidden bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Our Work in Action
          </h2>
          <p className="text-lg text-foreground/80">
            Scroll through our portfolio of successful projects
          </p>
        </div>
      </div>

      <motion.div
        style={{ x }}
        className="flex gap-6 px-4"
      >
        {[...portfolioItems, ...portfolioItems].map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[350px] sm:w-[400px] group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6">
                <span className="inline-block px-3 py-1 bg-accent text-primary rounded-full text-sm font-semibold mb-3 w-fit">
                  {item.tag}
                </span>
                <h3 className="text-white text-xl font-bold mb-2">
                  {item.title}
                </h3>
                <p className="text-white/80 text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </motion.div>

      <div className="text-center mt-8">
        <p className="text-sm text-foreground/60">
          ← Scroll to explore more projects →
        </p>
      </div>
    </section>
  );
}
