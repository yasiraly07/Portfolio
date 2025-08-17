import React from "react";
import { Card, CardContent } from "../ui/card";

const About = () => {
  return (
    <div className="px-12 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-6xl font-light text-foreground mb-6 tracking-tight">
            About Me
          </h1>
          <div className="w-24 h-px bg-border"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Main Bio */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              I am a dedicated NLP and Generative AI engineer with a passion for 
              building intelligent systems that bridge the gap between human language 
              and machine understanding.
            </p>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              My expertise spans across transformer architectures, large language models, 
              and cutting-edge generative AI techniques. I thrive on solving complex 
              linguistic challenges and creating AI solutions that feel natural and intuitive.
            </p>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              When I'm not coding, I enjoy researching the latest developments in AI, 
              contributing to open-source projects, and sharing knowledge through 
              technical writing and speaking engagements.
            </p>
          </div>

          {/* Quick Facts */}
          <div className="space-y-6">
            <Card className="border-border hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <h3 className="text-xl font-light text-foreground mb-4">Experience</h3>
                <p className="text-muted-foreground font-light">5+ years in NLP and AI research</p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <h3 className="text-xl font-light text-foreground mb-4">Education</h3>
                <p className="text-muted-foreground font-light">M.S. Computer Science</p>
                <p className="text-muted-foreground/80 font-light text-sm">Specialization in Machine Learning</p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <h3 className="text-xl font-light text-foreground mb-4">Focus Areas</h3>
                <div className="flex flex-wrap gap-2">
                  {["Transformers", "LLMs", "Text Generation", "NLU", "RAG Systems"].map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 bg-accent text-accent-foreground text-sm font-light rounded-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Philosophy */}
        <div className="mt-16 p-8 bg-accent rounded-lg">
          <h3 className="text-2xl font-light text-foreground mb-4">Philosophy</h3>
          <p className="text-lg text-muted-foreground font-light leading-relaxed italic">
            "The best AI systems are those that augment human creativity and intelligence, 
            not replace it. My goal is to build technology that empowers people to 
            communicate, create, and connect in more meaningful ways."
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;