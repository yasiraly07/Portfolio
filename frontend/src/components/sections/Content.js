import React from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { ExternalLink, Calendar } from "lucide-react";
import { contentData } from "../../data/mockData";

const Content = () => {
  const getTypeIcon = (type) => {
    const baseClasses = "w-8 h-8 p-2 rounded-lg";
    switch (type) {
      case "Article":
        return <div className={`${baseClasses} bg-blue-50 text-blue-600`}>A</div>;
      case "Tutorial":
        return <div className={`${baseClasses} bg-green-50 text-green-600`}>T</div>;
      case "Research":
        return <div className={`${baseClasses} bg-purple-50 text-purple-600`}>R</div>;
      case "Talk":
        return <div className={`${baseClasses} bg-orange-50 text-orange-600`}>S</div>;
      default:
        return <div className={`${baseClasses} bg-gray-50 text-gray-600`}>C</div>;
    }
  };

  return (
    <div className="px-12 py-16">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-6xl font-light text-black mb-6 tracking-tight">
            Content & Research
          </h1>
          <div className="w-24 h-px bg-gray-300"></div>
          <p className="text-xl text-gray-600 font-light mt-8 max-w-3xl">
            Sharing insights, research findings, and technical expertise through 
            articles, tutorials, and conference talks in the AI and NLP community.
          </p>
        </div>

        {/* Content List */}
        <div className="space-y-6">
          {contentData.map((content) => (
            <Card
              key={content.id}
              className="border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  {/* Type Icon */}
                  <div className="flex-shrink-0">
                    {getTypeIcon(content.type)}
                  </div>

                  {/* Content Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-2xl font-light text-black mb-2 leading-tight">
                          {content.title}
                        </h3>
                        <div className="flex items-center text-sm text-gray-500 font-light">
                          <Calendar className="w-4 h-4 mr-2" />
                          {content.date}
                          <span className="mx-3">•</span>
                          <span className="px-2 py-1 bg-gray-50 rounded text-xs">
                            {content.type}
                          </span>
                        </div>
                      </div>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-gray-300 text-gray-700 hover:bg-gray-50 font-light transition-all duration-200 hover:-translate-y-0.5"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Read More
                      </Button>
                    </div>

                    <p className="text-gray-600 font-light mb-4 leading-relaxed">
                      {content.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {content.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-50 text-gray-600 text-sm font-light rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Subscribe Section */}
        <div className="mt-16 p-8 bg-gray-50 rounded-lg text-center">
          <h3 className="text-2xl font-light text-black mb-4">
            Stay Updated
          </h3>
          <p className="text-gray-600 font-light mb-6 max-w-2xl mx-auto">
            Subscribe to get notified about new articles, research papers, 
            and insights in NLP and Generative AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 font-light"
            />
            <Button className="bg-black text-white hover:bg-gray-800 font-light transition-all duration-200 hover:scale-105">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Content;