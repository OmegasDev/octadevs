import React, { useState } from "react";
import { motion } from "motion/react";
import whatsappLogo from "../assets/whatsapp-logo.png"; // Put the official WhatsApp logo in your assets folder

interface WhatsAppButtonProps {
  onOpenChat?: () => void;
}

export function WhatsAppButton({ onOpenChat }: WhatsAppButtonProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const whatsappNumber = "2347039312869";
  const message = "Hi Octa Devs! I'm interested in your web development services.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  const handleClick = (e: React.MouseEvent) => {
    if (onOpenChat) {
      e.preventDefault();
      onOpenChat();
    }
  };

  const ButtonContent = () => (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      className="group cursor-pointer relative flex items-center"
    >
      {/* Sliding text */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isExpanded ? "max-w-[180px] pl-4" : "max-w-0"
        }`}
      >
        <span className="whitespace-nowrap font-semibold text-white">
          Chat with Omega
        </span>
      </div>

      {/* WhatsApp Circle with official logo */}
      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full  flex items-center justify-center ml-2 shadow-lg">
      <img
  src="/images/whatsapp-logo.png"
  alt="WhatsApp"
  className="w-12 - h-12 sm:w-8 sm:h-8"
/>
      </div>

      {/* Pulse */}
      <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 pointer-events-none" />
    </motion.div>
  );

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {onOpenChat ? (
        <button onClick={handleClick} className="relative">
          <ButtonContent />
        </button>
      ) : (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative block"
        >
          <ButtonContent />
        </a>
      )}
    </div>
  );
}
