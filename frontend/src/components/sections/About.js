import React from "react";
import { Card, CardContent } from "../ui/card";

const About = () => {
  return (
    <div className="px-4 sm:px-8 lg:px-12 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center sm:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-foreground mb-6 tracking-tight">
            About Me
          </h1>
          <div className="w-24 h-px bg-border mx-auto sm:mx-0"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 mb-16">
          {/* Main Bio */}
          <div className="lg:col-span-3 space-y-6">
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              I am a self-taught NLP and Generative AI engineer with a deep passion for 
              building intelligent systems that bridge the gap between human language 
              and machine understanding. My journey into AI started with curiosity and 
              has grown into expertise through hands-on learning and practical application.
            </p>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              My expertise spans across transformer architectures, large language models, 
              and cutting-edge generative AI techniques. I thrive on solving complex 
              linguistic challenges and creating AI solutions that feel natural and intuitive. 
              Every project is an opportunity to push the boundaries of what's possible with NLP.
            </p>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              When I'm not coding, I enjoy researching the latest developments in AI, 
              contributing to open-source projects, and sharing knowledge through 
              technical writing and speaking engagements. The AI community has taught me 
              so much, and I believe in giving back through collaboration and knowledge sharing.
            </p>
          </div>

          {/* Profile Picture - Skewed Rectangle */}
          <div className="lg:col-span-2 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="relative overflow-hidden rounded-lg shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&crop=face"
                  alt="Yasir Abbas"
                  className="w-64 h-80 sm:w-72 sm:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white/10"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Focus Areas */}
        <div className="mb-12">
          <Card className="border-border hover:shadow-lg transition-all duration-200 card-highlight">
            <CardContent className="p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-light text-foreground mb-6">Areas of Expertise</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {["Transformers", "Large Language Models", "Text Generation", "Natural Language Understanding", "RAG Systems", "Fine-tuning", "Prompt Engineering", "AI Ethics", "Open Source AI", "Neural Networks"].map((skill) => (
                  <span 
                    key={skill}
                    className="px-3 py-2 bg-accent text-accent-foreground text-sm font-light rounded-lg text-center"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Philosophy */}
        <div className="p-6 sm:p-8 bg-accent rounded-lg">
          <h3 className="text-xl sm:text-2xl font-light text-foreground mb-4">Philosophy</h3>
          <p className="text-lg text-muted-foreground font-light leading-relaxed italic">
            "The best AI systems are those that augment human creativity and intelligence, 
            not replace it. My goal is to build technology that empowers people to 
            communicate, create, and connect in more meaningful ways. Being self-taught 
            has taught me that learning never stops, and every challenge is an opportunity 
            to grow."
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;