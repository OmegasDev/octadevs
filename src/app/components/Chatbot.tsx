import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

const botResponses: { [key: string]: string } = {
  greeting: "Hello! 👋 I'm Omega, your Octa Devs assistant. How can I help you today?",
  pricing: "We offer three packages:\n\n📦 Starter - Perfect for small businesses\n💼 Business Class - For growing companies\n👑 Premium - Enterprise solutions\n\nWhich package interests you?",
  services: "Our services include:\n\n✅ Web Development (up to 30 pages)\n✅ WhatsApp Integration\n✅ SEO Optimization\n✅ Custom CMS/Admin Panel\n✅ Lead Capture Systems\n✅ Domain & Hosting Setup\n✅ Monthly Maintenance\n\nWhat would you like to know more about?",
  contact: "You can reach us via:\n\n📱 WhatsApp: 0703 931 2869\n📧 Email: hello@octadevs.com\n📍 Location: Awka, Eastern Nigeria\n\nWould you like to schedule a consultation?",
  starter: "The Starter Package includes:\n\n✨ Up to 5-page website\n✨ WhatsApp integration\n✨ Basic SEO\n✨ Mobile responsive\n✨ 7 days support\n\nPerfect for small businesses and NGOs! Would you like a custom quote?",
  business: "The Business Class Package includes:\n\n🚀 Everything in Starter\n🚀 Up to 10-page website\n🚀 Advanced SEO\n🚀 Professional copywriting\n🚀 14 days support\n\nIdeal for SMBs! Ready to get started?",
  premium: "The Premium Package includes:\n\n💎 Everything in Business Class\n💎 Custom CMS/Admin panel\n💎 Lead capture system\n💎 Custom UI design\n💎 30 days support\n\nPerfect for schools, hotels & enterprises! Let's discuss your project!",
  default: "That's a great question! For detailed information, I recommend chatting with our team directly on WhatsApp at 0703 931 2869. Would you like me to help you with something else?",
};

export function Chatbot({ isOpen, onClose }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: botResponses.greeting,
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey")) {
      return botResponses.greeting;
    } else if (lowerMessage.includes("price") || lowerMessage.includes("cost") || lowerMessage.includes("quote")) {
      return botResponses.pricing;
    } else if (lowerMessage.includes("service") || lowerMessage.includes("what do you")) {
      return botResponses.services;
    } else if (lowerMessage.includes("contact") || lowerMessage.includes("reach") || lowerMessage.includes("phone")) {
      return botResponses.contact;
    } else if (lowerMessage.includes("starter")) {
      return botResponses.starter;
    } else if (lowerMessage.includes("business")) {
      return botResponses.business;
    } else if (lowerMessage.includes("premium")) {
      return botResponses.premium;
    }

    return botResponses.default;
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // Simulate bot typing delay
    setTimeout(() => {
      const botMessage: Message = {
        id: messages.length + 2,
        text: getBotResponse(inputValue),
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  const handleQuickReply = (text: string) => {
    setInputValue(text);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-24 right-6 w-[90vw] sm:w-96 h-[600px] bg-background rounded-2xl shadow-2xl border border-border flex flex-col z-50 overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#075E54] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6"
                  fill="#25D366"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold">Omega</h3>
                <p className="text-xs text-white/80">Octa Devs Assistant</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/10 p-1 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#E5DDD5]">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.sender === "user"
                      ? "bg-[#DCF8C6]"
                      : "bg-white"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  <span className="text-[10px] text-gray-500 mt-1 block">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Replies */}
          <div className="px-4 py-2 bg-background border-t border-border">
            <div className="flex gap-2 overflow-x-auto pb-2">
              <button
                onClick={() => handleQuickReply("Pricing")}
                className="px-3 py-1 bg-secondary/30 hover:bg-secondary/50 rounded-full text-xs whitespace-nowrap transition-colors"
              >
                💰 Pricing
              </button>
              <button
                onClick={() => handleQuickReply("Services")}
                className="px-3 py-1 bg-secondary/30 hover:bg-secondary/50 rounded-full text-xs whitespace-nowrap transition-colors"
              >
                🛠️ Services
              </button>
              <button
                onClick={() => handleQuickReply("Contact")}
                className="px-3 py-1 bg-secondary/30 hover:bg-secondary/50 rounded-full text-xs whitespace-nowrap transition-colors"
              >
                📞 Contact
              </button>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 bg-background border-t border-border">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1"
              />
              <Button onClick={handleSend} size="icon" className="flex-shrink-0">
                <Send size={18} />
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
