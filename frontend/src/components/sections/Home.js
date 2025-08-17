import React from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "../ui/button";

const Home = () => {
  return (
    <div className="flex items-center justify-center min-h-screen px-12">
      <div className="max-w-4xl w-full">
        {/* Hero Content */}
        <div className="text-center mb-16">
          <h1 className="text-7xl font-light text-foreground mb-6 tracking-tight leading-tight">
            Shaping the Future of
            <br />
            <span className="text-muted-foreground">Natural Language</span>
          </h1>
          <p className="text-xl text-muted-foreground font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            I'm a passionate NLP and Generative AI engineer, crafting intelligent 
            systems that understand and generate human language with precision and creativity.
          </p>
          
          <div className="flex items-center justify-center gap-6">
            <Button 
              className="bg-foreground text-background hover:bg-foreground/90 px-8 py-3 text-base font-light transition-all duration-200"
            >
              View My Work
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button 
              variant="outline" 
              className="border-border text-muted-foreground hover:bg-accent hover:text-accent-foreground px-8 py-3 text-base font-light transition-all duration-200"
            >
              Get in Touch
            </Button>
          </div>
        </div>

        {/* Abstract Graphic */}
        <div className="flex justify-center mb-16">
          <div className="relative">
            <div className="w-32 h-32 border border-border rounded-full animate-spin-slow">
              <div className="absolute top-4 left-4 w-24 h-24 border border-muted rounded-full">
                <div className="absolute top-3 left-3 w-18 h-18 border border-muted-foreground rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-8">
          <a 
            href="#" 
            className="flex items-center text-muted-foreground hover:text-foreground transition-all duration-200"
          >
            <Github className="w-5 h-5 mr-2" />
            <span className="font-light">GitHub</span>
          </a>
          <a 
            href="#" 
            className="flex items-center text-muted-foreground hover:text-foreground transition-all duration-200"
          >
            <Linkedin className="w-5 h-5 mr-2" />
            <span className="font-light">LinkedIn</span>
          </a>
          <a 
            href="#" 
            className="flex items-center text-muted-foreground hover:text-foreground transition-all duration-200"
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