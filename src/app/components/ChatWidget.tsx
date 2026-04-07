import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Minimize2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

interface ChatWidgetProps {
  isOpen: boolean;
  onClose: () => void;
}

const botResponses = {
  greeting: [
    "Hello! 👋 Welcome to Octa Devs! I'm Omega,  How can I help you today?",
    "Hi there! 👋 I'm Omega from Octa Devs. What brings you here today?",
  ],
  pricing: [
    "We have 3 main packages:\n\n📦 Starter - Perfect for small businesses, NGOs, and personal brands\n📦 Business Class - Great for SMBs looking to grow\n📦 Premium - Enterprise solutions for schools, hotels, and startups\n\nWhich one interests you? Or would you like to discuss custom pricing?",
  ],
  services: [
    "We specialize in:\n\n💻 Web Development (up to 30 pages)\n🎨 Custom UI Design\n📱 WhatsApp Integration\n🔍 SEO Optimization\n⚙️ CMS/Admin Panels\n📊 Lead Capture Systems\n🛠️ Domain & Hosting Setup\n📝 Content Copywriting\n🔧 Monthly Maintenance\n💡 Web Consulting\n\nWhat service are you interested in?",
  ],
  timeline: [
    "Project timelines vary based on complexity:\n\n⏱️ Starter Package: 5-7 days\n⏱️ Business Class: 10-14 days\n⏱️ Premium: 3-4 weeks\n\nWe also offer rush delivery for urgent projects. Want to discuss your timeline?",
  ],
  location: [
    "📍 We're proudly based in Awka, Anambra State, Eastern Nigeria! We serve clients locally and internationally. Are you based in Nigeria or abroad?",
  ],
  contact: [
    "You can reach us at:\n\n📱 WhatsApp: 07039312869\n📧 Email: hello@octadevs.com\n📍 Location: Awka, Eastern Nigeria\n\nWould you like to schedule a consultation call?",
  ],
  default: [
    "That's a great question! Let me connect you with our team for detailed information. You can:\n\n1. Call/WhatsApp us at 07039312869\n2. Book a free consultation\n3. Tell me more about your project\n\nWhat works best for you?",
    "I'd love to help you with that! For specific details, our team would be happy to assist. Would you like to:\n\n1. Chat on WhatsApp: 07039312869\n2. Schedule a call\n3. Get a custom quote\n\nWhat's your preference?",
  ],
};

export function ChatWidget({ isOpen, onClose }: ChatWidgetProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isMinimized, setIsMinimized] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Send initial greeting
      setTimeout(() => {
        addBotMessage(botResponses.greeting[0]);
      }, 500);
    }
  }, [isOpen]);

  const addBotMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: "bot",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
    setIsTyping(false);
  };

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (
      lowerMessage.includes("hello") ||
      lowerMessage.includes("hi") ||
      lowerMessage.includes("hey")
    ) {
      return botResponses.greeting[1];
    } else if (
      lowerMessage.includes("price") ||
      lowerMessage.includes("cost") ||
      lowerMessage.includes("package") ||
      lowerMessage.includes("pricing")
    ) {
      return botResponses.pricing[0];
    } else if (
      lowerMessage.includes("service") ||
      lowerMessage.includes("offer") ||
      lowerMessage.includes("do you")
    ) {
      return botResponses.services[0];
    } else if (
      lowerMessage.includes("how long") ||
      lowerMessage.includes("timeline") ||
      lowerMessage.includes("duration") ||
      lowerMessage.includes("time")
    ) {
      return botResponses.timeline[0];
    } else if (
      lowerMessage.includes("location") ||
      lowerMessage.includes("where") ||
      lowerMessage.includes("awka")
    ) {
      return botResponses.location[0];
    } else if (
      lowerMessage.includes("contact") ||
      lowerMessage.includes("reach") ||
      lowerMessage.includes("call") ||
      lowerMessage.includes("email")
    ) {
      return botResponses.contact[0];
    } else {
      return botResponses.default[Math.floor(Math.random() * botResponses.default.length)];
    }
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // Show typing indicator
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const response = getBotResponse(inputValue);
      addBotMessage(response);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
          height: isMinimized ? "auto" : "600px",
        }}
        exit={{ opacity: 0, scale: 0.8, y: 20 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-6 right-6 w-[90vw] sm:w-96 bg-card border-2 border-border rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
        style={{ maxHeight: "90vh" }}
      >
        {/* Header */}
        <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center">
              <svg
                viewBox="0 0 32 32"
                className="w-6 h-6 fill-white"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.737 5.607 2.137 8.048l-2.137 7.952 7.933-2.127c2.42 1.37 5.173 2.127 8.067 2.127 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.467c-2.482 0-4.908-0.646-7.07-1.87l-0.507-0.292-5.247 1.417 1.426-5.31-0.321-0.532c-1.355-2.227-2.074-4.766-2.074-7.347 0-7.384 6.009-13.393 13.393-13.393s13.393 6.009 13.393 13.393c0 7.384-6.009 13.393-13.393 13.393zM22.936 19.556c-0.4-0.201-2.367-1.168-2.733-1.302s-0.634-0.201-0.901 0.201c-0.267 0.4-1.034 1.302-1.268 1.569s-0.467 0.301-0.867 0.1c-0.4-0.201-1.69-0.623-3.219-1.988-1.19-1.061-1.994-2.373-2.228-2.773s-0.025-0.617 0.176-0.817c0.181-0.18 0.4-0.469 0.601-0.703s0.267-0.4 0.4-0.668c0.133-0.267 0.067-0.502-0.033-0.703s-0.901-2.173-1.234-2.975c-0.324-0.781-0.654-0.675-0.901-0.687-0.233-0.012-0.5-0.014-0.767-0.014s-0.701 0.1-1.068 0.502c-0.367 0.4-1.401 1.369-1.401 3.342s1.434 3.876 1.634 4.143c0.201 0.267 2.825 4.314 6.845 6.052 0.957 0.414 1.704 0.661 2.286 0.846 0.962 0.306 1.837 0.262 2.528 0.159 0.771-0.115 2.367-0.968 2.701-1.903s0.334-1.736 0.234-1.903c-0.1-0.167-0.367-0.267-0.767-0.469z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold">Omega AI</h3>
              <p className="text-xs text-primary-foreground/80">Octa Devs Assistant</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="hover:bg-primary-foreground/10 p-2 rounded-lg transition-colors"
            >
              <Minimize2 size={18} />
            </button>
            <button
              onClick={onClose}
              className="hover:bg-primary-foreground/10 p-2 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/20">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                      message.sender === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border border-border"
                    }`}
                  >
                    <p className="whitespace-pre-line text-sm">{message.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.sender === "user"
                          ? "text-primary-foreground/70"
                          : "text-foreground/50"
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-card border border-border rounded-2xl px-4 py-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" />
                      <span
                        className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      />
                      <span
                        className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-card border-t border-border">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 bg-input-background border-border"
                />
                <Button onClick={handleSend} size="icon" className="flex-shrink-0">
                  <Send size={18} />
                </Button>
              </div>
              <p className="text-xs text-foreground/50 mt-2 text-center">
                Powered by Octa Devs AI • Available 24/7
              </p>
            </div>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
