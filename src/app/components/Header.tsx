import React from "react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { Button } from "./ui/button";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (id: string) => {
    // If we're not on the home page, navigate there first
    if (location.pathname !== "/") {
      navigate("/");
      // Wait for navigation to complete, then scroll
      setTimeout(() => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm z-50 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="text-2xl md:text-3xl font-bold text-primary">
            OCTA<span className="text-accent">DEVS</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleNavigation("/")}
              className={`text-foreground hover:text-primary transition-colors relative ${
                isActive("/") ? "text-primary font-semibold" : ""
              }`}
            >
              Home
              {isActive("/") && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"></span>
              )}
            </button>
            <button
              onClick={() => handleNavigation("/about")}
              className={`text-foreground hover:text-primary transition-colors relative ${
                isActive("/about") ? "text-primary font-semibold" : ""
              }`}
            >
              About
              {isActive("/about") && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"></span>
              )}
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => handleNavigation("/portfolio")}
              className={`text-foreground hover:text-primary transition-colors relative ${
                isActive("/portfolio") ? "text-primary font-semibold" : ""
              }`}
            >
              Portfolio
              {isActive("/portfolio") && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"></span>
              )}
            </button>
            <button
              onClick={() => handleNavigation("/contact")}
              className={`text-foreground hover:text-primary transition-colors relative ${
                isActive("/contact") ? "text-primary font-semibold" : ""
              }`}
            >
              Contact
              {isActive("/contact") && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"></span>
              )}
            </button>
            <Button onClick={() => handleNavigation("/contact")} size="lg">
              Get Started
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-primary px-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-6 flex flex-col gap-4">
            <button
              onClick={() => handleNavigation("/")}
              className={`text-foreground hover:text-primary transition-colors text-left py-2 ${
                isActive("/") ? "text-primary font-semibold border-l-2 border-primary pl-2" : ""
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavigation("/about")}
              className={`text-foreground hover:text-primary transition-colors text-left py-2 ${
                isActive("/about") ? "text-primary font-semibold border-l-2 border-primary pl-2" : ""
              }`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-foreground hover:text-primary transition-colors text-left py-2"
            >
              Services
            </button>
            <button
              onClick={() => handleNavigation("/portfolio")}
              className={`text-foreground hover:text-primary transition-colors text-left py-2 ${
                isActive("/portfolio") ? "text-primary font-semibold border-l-2 border-primary pl-2" : ""
              }`}
            >
              Portfolio
            </button>
            <button
              onClick={() => handleNavigation("/contact")}
              className={`text-foreground hover:text-primary transition-colors text-left py-2 ${
                isActive("/contact") ? "text-primary font-semibold border-l-2 border-primary pl-2" : ""
              }`}
            >
              Contact
            </button>
            <Button onClick={() => handleNavigation("/contact")} size="lg" className="w-full">
              Get Started
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
