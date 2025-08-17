import React from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "../ui/button";

const Home = () => {
  return (
    <div className="flex items-center justify-center min-h-screen px-4 sm:px-8 lg:px-12">
      <div className="max-w-4xl w-full">
        {/* Profile Picture - Mobile */}
        <div className="flex justify-center mb-12 sm:hidden">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
            alt="Yasir Abbas"
            className="w-32 h-32 rounded-full object-cover border-4 border-border shadow-lg"
          />
        </div>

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

        {/* Profile Picture - Desktop */}
        <div className="hidden sm:flex justify-center mb-16">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
              alt="Yasir Abbas"
              className="w-40 h-40 lg:w-48 lg:h-48 rounded-full object-cover border-4 border-border shadow-lg"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-transparent to-white/10"></div>
          </div>
        </div>

        {/* Abstract Graphic */}
        <div className="flex justify-center mb-16">
          <div className="relative">
            <div className="w-24 h-24 sm:w-32 sm:h-32 border border-border rounded-full animate-spin-slow">
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 w-18 h-18 sm:w-24 sm:h-24 border border-muted rounded-full">
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 w-14 h-14 sm:w-18 sm:h-18 border border-muted-foreground rounded-full"></div>
              </div>
            </div>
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