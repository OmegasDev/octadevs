import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const faqs = [
  {
    question: "How long does it take to build a website?",
    answer:
      "Project timelines vary based on complexity. Starter packages take 5-7 days, Business Class takes 10-14 days, and Premium projects take 3-4 weeks. We also offer rush delivery for urgent projects.",
  },
  {
    question: "Do you provide hosting and domain services?",
    answer:
      "Yes! We offer complete domain registration and hosting setup as part of our additional services. We'll handle everything from purchasing your domain to configuring your hosting environment.",
  },
  {
    question: "Can I update the website content myself?",
    answer:
      "Absolutely! Our Premium package includes a custom CMS/Admin panel that allows you to easily update content, add new pages, upload images, and manage your website without technical knowledge.",
  },
  {
    question: "What happens after my website is launched?",
    answer:
      "All our packages include post-deployment support (7-30 days depending on your package). We also offer monthly maintenance plans to keep your website updated, secure, and running smoothly.",
  },
  {
    question: "Do you work with businesses outside Awka?",
    answer:
      "Yes! While we're based in Awka, Eastern Nigeria, we serve clients across Nigeria and internationally. We work remotely with businesses worldwide.",
  },
  {
    question: "What if I need changes after the website is completed?",
    answer:
      "We include revisions during the development process. After launch, you can request changes anytime. Minor updates are covered in your support period, while major changes can be handled through our maintenance plans.",
  },
  {
    question: "Can you help with SEO and digital marketing?",
    answer:
      "Yes! All our packages include SEO optimization. Business Class and Premium packages include advanced SEO and professional copywriting. We can also provide ongoing SEO and digital marketing services.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept bank transfers, mobile money, and online payments. Payment terms are flexible: typically 50% upfront and 50% on completion. Contact us to discuss payment options that work for you.",
  },
  {
    question: "Do you offer e-commerce functionality?",
    answer:
      "Yes! We can integrate e-commerce features into any package. This includes product catalogs, shopping carts, payment gateways (Paystack, Flutterwave), and order management systems.",
  },
  {
    question: "How do I get started?",
    answer:
      "Simply click the 'Chat with Omega' button to start a conversation! We'll discuss your project requirements, recommend the best package for your needs, and provide a custom quote. It's that easy!",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-foreground/80">
            Got questions? We've got answers!
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4 px-2">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-card border-2 border-border rounded-xl overflow-hidden hover:border-primary/50 transition-colors"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left group"
              >
                <span className="font-semibold text-lg pr-4 group-hover:text-primary transition-colors">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`flex-shrink-0 text-foreground/60 group-hover:text-primary transition-all ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  size={24}
                />
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-foreground/70 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-foreground/70 mb-4">Still have questions?</p>
          <button
            onClick={() => {
              // This would trigger the chat widget
              const event = new CustomEvent("openChat");
              window.dispatchEvent(event);
            }}
            className="text-primary hover:underline font-semibold"
          >
            Chat with us now →
          </button>
        </div>
      </div>
    </section>
  );
}
