import { Check } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import React from "react";

const packages = [
  {
    name: "Starter",
    tagline: "Perfect for Getting Started",
    audience: "Small Businesses, Personal Brands & NGOs",
    features: [
      "Up to 5-page website",
      "WhatsApp integration",
      "Basic SEO optimization",
      "Mobile responsive design",
      "7 days post-deployment support",
      "Free consultation",
    ],
    popular: false,
  },
  {
    name: "Business Class",
    tagline: "Grow Your Business Online",
    audience: "Small to Medium Businesses",
    features: [
      "Everything in Starter",
      "Up to 10-page website",
      "Advanced SEO optimization",
      "Professional website copywriting",
      "Contact forms & integrations",
      "14 days post-deployment support",
      "Performance optimization",
    ],
    popular: true,
  },
  {
    name: "Premium",
    tagline: "Enterprise-Grade Solutions",
    audience: "Schools, Hotels, Churches, Medium Companies & Startups",
    features: [
      "Everything in Business Class",
      "Custom CMS/Admin panel",
      "Lead capture system",
      "Custom UI design",
      "Advanced integrations",
      "Priority support",
      "30 days post-deployment support",
      "Ongoing updates & maintenance",
    ],
    popular: false,
  },
];

const additionalServices = [
  {
    title: "Domain Setup",
    description: "Professional domain registration and DNS configuration",
  },
  {
    title: "Hosting Setup",
    description: "Reliable and fast hosting solutions for your website",
  },
  {
    title: "Content Copywriting",
    description: "Engaging content that converts visitors into customers",
  },
  {
    title: "Monthly Maintenance",
    description: "Keep your website updated, secure, and running smoothly",
  },
  {
    title: "Web Consulting",
    description: "Expert guidance on digital strategy and online presence",
  },
];

export function Services() {
  const handleGetQuote = () => {
    const whatsappNumber = "2347039312869";
    const message = "Hi Octa Devs! I'd like to get a quote for your web development services.";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Web Development Packages
          </h2>
          <p className="text-lg text-foreground/80">
  We design and build high-impact web solutions for businesses locally and globally
</p>
        </div>

        {/* Packages Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16 md:mb-24 px-2">
          {packages.map((pkg, index) => (
            <Card
              key={index}
              className={`border-2 relative ${
                pkg.popular
                  ? "border-primary shadow-xl scale-105"
                  : "border-border hover:border-primary/50"
              } transition-all duration-300 hover:shadow-xl`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              <CardContent className="p-6 md:p-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                  <p className="text-sm text-primary font-semibold mb-3">
                    {pkg.tagline}
                  </p>
                  <p className="text-sm text-foreground/70 italic">
                    {pkg.audience}
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="text-primary-foreground" size={14} />
                      </div>
                      <span className="text-foreground/80 leading-relaxed">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={handleGetQuote}
                  className="w-full"
                  variant={pkg.popular ? "default" : "outline"}
                  size="lg"
                >
                  Get Custom Quote
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Services */}
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-3">
              Additional Services
            </h3>
            <p className="text-foreground/80 px-2">
              Complete digital solutions to support your online presence
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 px-2">
            {additionalServices.map((service, index) => (
              <Card key={index} className="border-border hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-lg mb-2">{service.title}</h4>
                  <p className="text-foreground/70 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-foreground/70 mb-4 px-2">
              Need a custom solution? Let's discuss your project!
            </p>
            <Button onClick={handleGetQuote} size="lg" className="text-base">
              Chat with Us on WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
