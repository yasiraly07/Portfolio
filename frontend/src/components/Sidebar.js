import React from "react";
import { Home, User, Zap, Briefcase, Mail, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { Button } from "./ui/button";

const Sidebar = ({ activeSection, setActiveSection }) => {
  const { theme, toggleTheme } = useTheme();

  const navigationItems = [
    { name: "Home", icon: Home },
    { name: "About", icon: User },
    { name: "Skills", icon: Zap },
    { name: "Projects", icon: Briefcase },
    { name: "Contact", icon: Mail },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-background border-r border-border z-50 transition-colors duration-300">
      <div className="flex flex-col h-full">
        {/* Logo/Name */}
        <div className="p-8 border-b border-border">
          <h1 className="text-2xl font-light tracking-tight text-foreground">
            Yasir Abbas
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-light">
            NLP & Generative AI Engineer
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-8">
          <ul className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.name}>
                  <button
                    onClick={() => setActiveSection(item.name)}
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
        <div className="p-6 border-t border-border">
          <p className="text-xs text-muted-foreground font-light">
            © 2025 Yasir Abbas
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;