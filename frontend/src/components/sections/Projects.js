import React from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Github, ExternalLink } from "lucide-react";
import { projectsData } from "../../data/mockData";

const Projects = () => {
  return (
    <div className="px-4 sm:px-8 lg:px-12 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center sm:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-foreground mb-6 tracking-tight">
            Featured Projects
          </h1>
          <div className="w-24 h-px bg-border mx-auto sm:mx-0"></div>
          <p className="text-lg sm:text-xl text-muted-foreground font-light mt-8 max-w-3xl mx-auto sm:mx-0">
            A showcase of innovative NLP and AI solutions, from research prototypes 
            to production-ready systems that push the boundaries of natural language understanding.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {projectsData.map((project) => (
            <Card
              key={project.id}
              className="border-border overflow-hidden hover:shadow-xl transition-all duration-300 group card-highlight"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-48 sm:h-56 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <CardContent className="p-4 sm:p-6">
                {/* Project Title */}
                <h3 className="text-lg sm:text-xl font-light text-foreground mb-3 leading-tight">
                  {project.name}
                </h3>

                {/* Project Description */}
                <p className="text-muted-foreground font-light mb-4 leading-relaxed text-sm sm:text-base">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-accent text-accent-foreground text-xs font-light rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-border text-muted-foreground hover:bg-accent hover:text-accent-foreground font-light transition-all duration-200"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 bg-foreground text-background hover:bg-foreground/90 font-light transition-all duration-200"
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
          <p className="text-lg text-muted-foreground font-light mb-6 px-4 sm:px-0">
            Want to see more projects or collaborate on something exciting?
          </p>
          <Button className="w-full sm:w-auto bg-foreground text-background hover:bg-foreground/90 px-8 py-3 text-base font-light transition-all duration-200">
            Get in Touch
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Projects;