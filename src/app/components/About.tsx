import React from "react";
import { Card, CardContent } from "./ui/card";
import { OctaIcon } from "./ui/OctaIcon";
import {
  OctaShieldIcon,
  OctaGrowthIcon,
  OctaTargetIcon,
  OctaInnovationIcon,
  OctaSparkIcon,
  OctaUsersIcon,
  OctaChartIcon,
} from "./icons/OctaIcons";

/* =========================
   STATS (CAN REUSE STYLE)
========================= */

const stats = [
  { label: "Years Experience", value: "5+", icon: <OctaShieldIcon /> },
  { label: "Projects Delivered", value: "50+", icon: <OctaGrowthIcon /> },
  { label: "Happy Clients", value: "40+", icon: <OctaUsersIcon /> },
  { label: "Success Rate", value: "98%", icon: <OctaTargetIcon /> },
];

/* =========================
   VALUES (NO REPEAT ICONS)
========================= */

const values = [
  {
    title: "Innovation First",
    description:
      "We stay ahead of technology trends to deliver cutting-edge solutions that give your business a competitive advantage.",
    icon: <OctaSparkIcon />, // unique
  },
  {
    title: "Client-Centric",
    description:
      "Your success is our success. We work closely with you to understand your goals and deliver solutions that exceed expectations.",
    icon: <OctaUsersIcon />, // different from spark
  },
  {
    title: "Quality Driven",
    description:
      "Every line of code, every design element is crafted with precision. We don't just build websites, we build digital experiences.",
    icon: <OctaShieldIcon />, // different again
  },
  {
    title: "Results Focused",
    description:
      "We measure our success by your results. From increased conversions to improved user engagement, we deliver measurable impact.",
    icon: <OctaChartIcon />, // unique
  },
];

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            About Octa Devs
          </h2>
          <p className="text-lg text-foreground/80 px-2">
            Based in Awka, Nigeria — delivering world-class web solutions for businesses everywhere
          </p>
        </div>

        {/* Story */}
        <div className="max-w-4xl mx-auto mb-16 px-2">
          <div className="prose prose-lg max-w-none text-foreground/80 space-y-4">
            <p className="text-lg leading-relaxed">
              <strong className="text-primary">Octa Devs</strong> is a digital solutions and technology venture studio based in Awka, Eastern Nigeria.
              We specialize in building, deploying, and operating web platforms, digital products, and tech-enabled services
              that transform businesses and serve consumers across Nigeria and beyond.
            </p>
            <p className="text-lg leading-relaxed">
              Founded with a vision to bridge the digital gap, we combine international best practices with
              local market understanding to deliver solutions that truly work. From startups
              to established enterprises, we've helped businesses grow and scale digitally.
            </p>
            <p className="text-lg leading-relaxed">
              Our team of developers, designers, and strategists work collaboratively to turn your ideas
              into reality. We don’t just build websites—we create digital experiences that engage, convert, and scale.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4">
                <OctaIcon>{stat.icon}</OctaIcon>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-foreground/70">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-10 md:mb-12">
            What Drives Us
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 px-2">
            {values.map((value, index) => (
              <Card
                key={index}
                className="border-border bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <CardContent className="p-6 text-center space-y-4">

                  <div className="flex justify-center">
                    <OctaIcon>{value.icon}</OctaIcon>
                  </div>

                  <h4 className="text-lg font-semibold">
                    {value.title}
                  </h4>

                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {value.description}
                  </p>

                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Mission */}
        <div className="mt-16 max-w-4xl mx-auto px-2">
          <Card className="border-2 border-primary/20 bg-accent/30">
            <CardContent className="p-8 md:p-12 text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-primary">
                Our Mission
              </h3>
              <p className="text-lg text-foreground/80 leading-relaxed">
                To empower businesses with world-class digital solutions that drive growth,
                increase efficiency, and create lasting impact. We’re committed to building
                scalable, high-performance digital products for modern businesses.
              </p>
            </CardContent>
          </Card>
        </div>

      </div>
    </section>
  );
}
