import React from "react";
import { Card, CardContent } from "../ui/card";
import { Progress } from "../ui/progress";
import { skillsData } from "../../data/mockData";

const Skills = () => {
  return (
    <div className="px-12 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-6xl font-light text-black mb-6 tracking-tight">
            Skills & Expertise
          </h1>
          <div className="w-24 h-px bg-gray-300"></div>
          <p className="text-xl text-gray-600 font-light mt-8 max-w-2xl">
            A comprehensive toolkit for building intelligent language systems 
            and machine learning solutions.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Object.entries(skillsData).map(([category, data]) => (
            <Card 
              key={category}
              className="border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-light text-black mb-2">
                    {category}
                  </h3>
                  <Progress 
                    value={data.level} 
                    className="h-2 bg-gray-100"
                  />
                  <p className="text-sm text-gray-500 mt-2 font-light">
                    {data.level}% Proficiency
                  </p>
                </div>
                
                <div className="space-y-3">
                  <h4 className="text-lg font-light text-gray-700 mb-3">
                    Technologies & Tools
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {data.items.map((item, index) => (
                      <span
                        key={index}
                        className="px-3 py-2 bg-gray-50 text-gray-700 text-sm font-light rounded-lg hover:bg-gray-100 transition-colors duration-200"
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
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="border-gray-100 text-center p-8">
            <CardContent className="p-0">
              <h3 className="text-3xl font-light text-black mb-2">50+</h3>
              <p className="text-gray-600 font-light">Projects Completed</p>
            </CardContent>
          </Card>
          
          <Card className="border-gray-100 text-center p-8">
            <CardContent className="p-0">
              <h3 className="text-3xl font-light text-black mb-2">15+</h3>
              <p className="text-gray-600 font-light">Languages Supported</p>
            </CardContent>
          </Card>
          
          <Card className="border-gray-100 text-center p-8">
            <CardContent className="p-0">
              <h3 className="text-3xl font-light text-black mb-2">5+</h3>
              <p className="text-gray-600 font-light">Years Experience</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Skills;