import React, { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Home from "./components/sections/Home";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import { ThemeProvider } from "./context/ThemeContext";
import PageTransition from "./components/PageTransition";

function App() {
  const [activeSection, setActiveSection] = useState("Home");
  const [isLoading, setIsLoading] = useState(false);

  const handleSectionChange = (section) => {
    setIsLoading(true);
    setTimeout(() => {
      setActiveSection(section);
      setIsLoading(false);
    }, 300);
  };

  const renderActiveSection = () => {
    if (isLoading) {
      return <PageTransition />;
    }

    switch (activeSection) {
      case "Home":
        return <Home />;
      case "About":
        return <About />;
      case "Skills":
        return <Skills />;
      case "Projects":
        return <Projects />;
      case "Contact":
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <ThemeProvider>
      <div className="App">
        <div className="flex min-h-screen bg-background transition-colors duration-300">
          <Sidebar 
            activeSection={activeSection} 
            setActiveSection={handleSectionChange}
          />
          <main className="flex-1 lg:ml-64">
            <div className="min-h-screen">
              {renderActiveSection()}
            </div>
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;