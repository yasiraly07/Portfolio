import React from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Github, ExternalLink } from "lucide-react";
import { projectsData } from "../../data/mockData";

const Projects = () => {
  return (
    <div className="px-12 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-6xl font-light text-black mb-6 tracking-tight">
            Featured Projects
          </h1>
          <div className="w-24 h-px bg-gray-300"></div>
          <p className="text-xl text-gray-600 font-light mt-8 max-w-3xl">
            A showcase of innovative NLP and AI solutions, from research prototypes 
            to production-ready systems that push the boundaries of natural language understanding.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <Card
              key={project.id}
              className="border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <CardContent className="p-6">
                {/* Project Title */}
                <h3 className="text-xl font-light text-black mb-3 leading-tight">
                  {project.name}
                </h3>

                {/* Project Description */}
                <p className="text-gray-600 font-light mb-4 leading-relaxed text-sm">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-50 text-gray-600 text-xs font-light rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50 font-light transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 bg-black text-white hover:bg-gray-800 font-light transition-all duration-200 hover:scale-105"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 font-light mb-6">
            Want to see more projects or collaborate on something exciting?
          </p>
          <Button className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-base font-light transition-all duration-200 hover:scale-105">
            Get in Touch
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Projects;