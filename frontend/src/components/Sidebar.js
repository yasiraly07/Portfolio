import React from "react";
import { Home, User, Zap, Briefcase, BookOpen } from "lucide-react";

const Sidebar = ({ activeSection, setActiveSection }) => {
  const navigationItems = [
    { name: "Home", icon: Home },
    { name: "About", icon: User },
    { name: "Skills", icon: Zap },
    { name: "Projects", icon: Briefcase },
    { name: "Content", icon: BookOpen },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-100 z-50">
      <div className="flex flex-col h-full">
        {/* Logo/Name */}
        <div className="p-8 border-b border-gray-100">
          <h1 className="text-2xl font-light tracking-tight text-black">
            Yasir Abbas
          </h1>
          <p className="text-sm text-gray-600 mt-1 font-light">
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
                        ? "bg-gray-50 text-black"
                        : "text-gray-600 hover:bg-gray-50 hover:text-black hover:-translate-y-0.5"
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

        {/* Footer */}
        <div className="p-6 border-t border-gray-100">
          <p className="text-xs text-gray-400 font-light">
            © 2025 Yasir Abbas
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;