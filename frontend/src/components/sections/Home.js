import React from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "../ui/button";

const Home = () => {
  return (
    <div className="flex items-center justify-center min-h-screen px-12">
      <div className="max-w-4xl w-full">
        {/* Hero Content */}
        <div className="text-center mb-16">
          <h1 className="text-7xl font-light text-black mb-6 tracking-tight leading-tight">
            Shaping the Future of
            <br />
            <span className="text-gray-600">Natural Language</span>
          </h1>
          <p className="text-xl text-gray-600 font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            I'm a passionate NLP and Generative AI engineer, crafting intelligent 
            systems that understand and generate human language with precision and creativity.
          </p>
          
          <div className="flex items-center justify-center gap-6">
            <Button 
              className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-base font-light transition-all duration-200 hover:scale-105"
            >
              View My Work
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button 
              variant="outline" 
              className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 text-base font-light transition-all duration-200 hover:-translate-y-0.5"
            >
              Get in Touch
            </Button>
          </div>
        </div>

        {/* Abstract Graphic */}
        <div className="flex justify-center mb-16">
          <div className="relative">
            <div className="w-32 h-32 border border-gray-200 rounded-full animate-spin-slow">
              <div className="absolute top-4 left-4 w-24 h-24 border border-gray-300 rounded-full">
                <div className="absolute top-3 left-3 w-18 h-18 border border-gray-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-8">
          <a 
            href="#" 
            className="flex items-center text-gray-600 hover:text-black transition-all duration-200 hover:-translate-y-0.5"
          >
            <Github className="w-5 h-5 mr-2" />
            <span className="font-light">GitHub</span>
          </a>
          <a 
            href="#" 
            className="flex items-center text-gray-600 hover:text-black transition-all duration-200 hover:-translate-y-0.5"
          >
            <Linkedin className="w-5 h-5 mr-2" />
            <span className="font-light">LinkedIn</span>
          </a>
          <a 
            href="#" 
            className="flex items-center text-gray-600 hover:text-black transition-all duration-200 hover:-translate-y-0.5"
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