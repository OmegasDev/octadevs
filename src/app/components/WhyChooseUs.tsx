import React from "react";
import { Award, Clock, HeadphonesIcon, Shield, Users, Zap } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const reasons = [
  {
    icon: Users,
    title: "Local Expertise",
    description:
      "Based in Awka, we understand the Nigerian market and business needs. We speak your language, literally and figuratively.",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description:
      "We know time is money. Our streamlined process ensures quick turnaround without compromising quality.",
  },
  {
    icon: Shield,
    title: "Reliable & Secure",
    description:
      "Your website is built with security in mind. We use industry best practices to keep your data and customers safe.",
  },
  {
    icon: Award,
    title: "Quality Guaranteed",
    description:
      "Every project goes through rigorous testing. We don't just build websites, we craft digital experiences.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description:
      "Questions? Issues? We're here for you. Post-deployment support included in all our packages.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description:
      "We respect deadlines. Your project will be delivered on time, every time, or we work until it's perfect.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Why Choose Octa Devs?
          </h2>
          <p className="text-lg text-foreground/80">
            We're not just another web agency. Here's what makes us different.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-2">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Card
                key={index}
                className="border-border bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center group-hover:bg-primary transition-colors">
                    <Icon className="text-primary group-hover:text-primary-foreground transition-colors" size={28} />
                  </div>
                  <h3 className="text-xl font-semibold">{reason.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {reason.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Trust Badge */}
        <div className="mt-12 md:mt-16 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-6 md:gap-12 text-foreground/60">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">50+</div>
              <div className="text-sm">Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">98%</div>
              <div className="text-sm">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">24/7</div>
              <div className="text-sm">Support Available</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">5+</div>
              <div className="text-sm">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
