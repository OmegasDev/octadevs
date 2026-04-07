import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const handleWhatsAppContact = () => {
    const whatsappNumber = "2347039312869";
    const message = "Hi Octa Devs! I'm interested in learning more about your services.";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="home" className="pt-20 sm:pt-24 md:pt-32 pb-12 sm:pb-16 md:pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Building Digital Solutions That{" "}
              <span className="text-primary bg-accent/30 px-2">Transform</span> Businesses
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 max-w-xl px-1">
              Based in Awka, Eastern Nigeria, we are a technology venture studio that builds, deploys, and operates web platforms,
              digital products, and tech-enabled services for businesses and consumers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 px-2">
              <Button size="lg" onClick={handleWhatsAppContact} className="text-base group">
                Start Your Project
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  const element = document.getElementById("services");
                  element?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-base"
              >
                Explore Services
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative px-1 ">
            <div className="aspect-[4/3] rounded-2xl  overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759884247173-3db27f7fafef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXZlbG9wbWVudCUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzMwMTY5MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern web development workspace"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-2xl -z-10 hidden md:block" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-secondary rounded-2xl -z-10 hidden md:block" />
          </div>
        </div>
      </div>
    </section>
  );
}