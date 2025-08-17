import React, { useState } from "react";
import { Home, User, Zap, Briefcase, Mail, Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { Button } from "./ui/button";

const Sidebar = ({ activeSection, setActiveSection }) => {
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { name: "Home", icon: Home },
    { name: "About", icon: User },
    { name: "Skills", icon: Zap },
    { name: "Projects", icon: Briefcase },
    { name: "Contact", icon: Mail },
  ];

  const handleNavigation = (sectionName) => {
    setActiveSection(sectionName);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="fixed top-4 left-4 z-50 lg:hidden">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="bg-background/95 backdrop-blur-sm border-border"
        >
          {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-64 bg-background border-r border-border z-50 transition-all duration-300 ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        <div className="flex flex-col h-full">
          {/* Close button for mobile */}
          {isMobileMenuOpen && (
            <div className="flex justify-end p-4 lg:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          )}

          {/* Logo/Name */}
          <div className="p-6 sm:p-8 border-b border-border">
            <div className="flex items-center space-x-3">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face"
                alt="Yasir Abbas"
                className="w-10 h-10 rounded-full object-cover border-2 border-border"
              />
              <div>
                <h1 className="text-lg sm:text-xl font-light tracking-tight text-foreground">
                  Yasir Abbas
                </h1>
                <p className="text-xs text-muted-foreground font-light">
                  NLP & AI Engineer
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-8">
            <ul className="space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.name}>
                    <button
                      onClick={() => handleNavigation(item.name)}
                      className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-all duration-200 group ${
                        activeSection === item.name
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      }`}
                    >
                      <Icon className="w-5 h-5 mr-3" />
                      <span className="font-light">{item.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Theme Toggle */}
          <div className="px-4 py-4 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleTheme}
              className="w-full justify-start font-light"
            >
              {theme === "light" ? (
                <>
                  <Moon className="w-4 h-4 mr-2" />
                  Dark Mode
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 mr-2" />
                  Light Mode
                </>
              )}
            </Button>
          </div>

          {/* Footer */}
          <div className="p-4 sm:p-6 border-t border-border">
            <p className="text-xs text-muted-foreground font-light text-center">
              © 2025 Yasir Abbas
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;