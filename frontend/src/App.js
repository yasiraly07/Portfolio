import React, { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Home from "./components/sections/Home";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Content from "./components/sections/Content";

function App() {
  const [activeSection, setActiveSection] = useState("Home");

  const renderActiveSection = () => {
    switch (activeSection) {
      case "Home":
        return <Home />;
      case "About":
        return <About />;
      case "Skills":
        return <Skills />;
      case "Projects":
        return <Projects />;
      case "Content":
        return <Content />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="App">
      <div className="flex min-h-screen bg-white">
        <Sidebar 
          activeSection={activeSection} 
          setActiveSection={setActiveSection} 
        />
        <main className="flex-1 ml-64">
          <div className="min-h-screen">
            {renderActiveSection()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;