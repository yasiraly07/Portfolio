import React from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "../ui/button";

const Home = () => {
  return (
    <div className="flex items-center justify-center min-h-screen px-4 sm:px-8 lg:px-12">
      <div className="max-w-4xl w-full">
        {/* Hero Content */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-light text-foreground mb-6 tracking-tight leading-tight">
            Shaping the Future of
            <br />
            <span className="text-muted-foreground">Natural Language</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground font-light mb-12 max-w-2xl mx-auto leading-relaxed px-4 sm:px-0">
            I'm a passionate, self-taught NLP and Generative AI engineer, crafting intelligent 
            systems that understand and generate human language with precision and creativity.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 px-4 sm:px-0">
            <Button 
              className="w-full sm:w-auto bg-foreground text-background hover:bg-foreground/90 px-8 py-3 text-base font-light transition-all duration-200"
            >
              View My Work
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button 
              variant="outline" 
              className="w-full sm:w-auto border-border text-muted-foreground hover:bg-accent hover:text-accent-foreground px-8 py-3 text-base font-light transition-all duration-200"
            >
              Get in Touch
            </Button>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8">
          <a 
            href="#" 
            className="flex items-center text-muted-foreground hover:text-foreground transition-all duration-200 w-full sm:w-auto justify-center sm:justify-start"
          >
            <Github className="w-5 h-5 mr-2" />
            <span className="font-light">GitHub</span>
          </a>
          <a 
            href="#" 
            className="flex items-center text-muted-foreground hover:text-foreground transition-all duration-200 w-full sm:w-auto justify-center sm:justify-start"
          >
            <Linkedin className="w-5 h-5 mr-2" />
            <span className="font-light">LinkedIn</span>
          </a>
          <a 
            href="#" 
            className="flex items-center text-muted-foreground hover:text-foreground transition-all duration-200 w-full sm:w-auto justify-center sm:justify-start"
          >
            <Mail className="w-5 h-5 mr-2" />
            <span className="font-light">Email</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;