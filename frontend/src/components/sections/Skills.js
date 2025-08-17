import React from "react";
import { Card, CardContent } from "../ui/card";
import { Progress } from "../ui/progress";
import { skillsData } from "../../data/mockData";

const Skills = () => {
  return (
    <div className="px-4 sm:px-8 lg:px-12 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center sm:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-foreground mb-6 tracking-tight">
            Skills & Expertise
          </h1>
          <div className="w-24 h-px bg-border mx-auto sm:mx-0"></div>
          <p className="text-lg sm:text-xl text-muted-foreground font-light mt-8 max-w-2xl mx-auto sm:mx-0">
            A comprehensive toolkit for building intelligent language systems 
            and machine learning solutions through self-directed learning.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {Object.entries(skillsData).map(([category, data]) => (
            <Card 
              key={category}
              className="border-border hover:shadow-lg transition-all duration-300 card-highlight"
            >
              <CardContent className="p-6 sm:p-8">
                <div className="mb-6">
                  <h3 className="text-xl sm:text-2xl font-light text-foreground mb-2">
                    {category}
                  </h3>
                  <Progress 
                    value={data.level} 
                    className="h-2 bg-accent"
                  />
                  <p className="text-sm text-muted-foreground mt-2 font-light">
                    {data.level}% Proficiency
                  </p>
                </div>
                
                <div className="space-y-3">
                  <h4 className="text-lg font-light text-muted-foreground mb-3">
                    Technologies & Tools
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {data.items.map((item, index) => (
                      <span
                        key={index}
                        className="px-3 py-2 bg-accent text-accent-foreground text-sm font-light rounded-lg hover:bg-accent/80 transition-colors duration-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          <Card className="border-border text-center p-6 sm:p-8 card-highlight">
            <CardContent className="p-0">
              <h3 className="text-2xl sm:text-3xl font-light text-foreground mb-2">50+</h3>
              <p className="text-muted-foreground font-light text-sm sm:text-base">Projects Completed</p>
            </CardContent>
          </Card>
          
          <Card className="border-border text-center p-6 sm:p-8 card-highlight">
            <CardContent className="p-0">
              <h3 className="text-2xl sm:text-3xl font-light text-foreground mb-2">15+</h3>
              <p className="text-muted-foreground font-light text-sm sm:text-base">Languages Supported</p>
            </CardContent>
          </Card>
          
          <Card className="border-border text-center p-6 sm:p-8 card-highlight">
            <CardContent className="p-0">
              <h3 className="text-2xl sm:text-3xl font-light text-foreground mb-2">3+</h3>
              <p className="text-muted-foreground font-light text-sm sm:text-base">Years Learning</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Skills;