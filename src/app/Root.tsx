import { Outlet } from "react-router";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { ChatWidget } from "./components/ChatWidget";
import { SplashScreen } from "./components/SplashScreen";
import React, { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";

export function Root() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Chat logic
  useEffect(() => {
    const handleOpenChat = () => setIsChatOpen(true);
    window.addEventListener("openChat", handleOpenChat);
    return () => window.removeEventListener("openChat", handleOpenChat);
  }, []);

  // Splash ALWAYS runs on reload
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <SplashScreen key="splash" />}
      </AnimatePresence>

      {!isLoading && (
        <div className="min-h-screen">
          <Header />
          <main>
            <Outlet />
          </main>
          <Footer />
          <WhatsAppButton onOpenChat={() => setIsChatOpen(true)} />
          <ChatWidget
            isOpen={isChatOpen}
            onClose={() => setIsChatOpen(false)}
          />
        </div>
      )}
    </>
  );
}
