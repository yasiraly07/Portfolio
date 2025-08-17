import React, { useState } from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    // Reset form after submission
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "yasir.abbas@example.com",
      link: "mailto:yasir.abbas@example.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (555) 123-4567",
      link: "tel:+15551234567"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "San Francisco, CA",
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      link: "https://github.com/yasirabas",
      color: "hover:text-gray-800 dark:hover:text-gray-200"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      link: "https://linkedin.com/in/yasirabas",
      color: "hover:text-blue-600"
    },
    {
      icon: Twitter,
      label: "Twitter",
      link: "https://twitter.com/yasirabas",
      color: "hover:text-blue-400"
    }
  ];

  return (
    <div className="px-4 sm:px-8 lg:px-12 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center sm:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-foreground mb-6 tracking-tight">
            Get In Touch
          </h1>
          <div className="w-24 h-px bg-border mx-auto sm:mx-0 mb-8"></div>
          <p className="text-lg sm:text-xl text-muted-foreground font-light max-w-3xl mx-auto sm:mx-0">
            Let's collaborate on innovative NLP and AI projects. Whether you have a 
            research idea, need consultation, or want to discuss opportunities, I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div>
            <Card className="border-border card-highlight">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-light text-foreground mb-6">
                  Send a Message
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="font-light">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your name"
                        required
                        className="font-light"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="font-light">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your@email.com"
                        required
                        className="font-light"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="font-light">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="What's this about?"
                      required
                      className="font-light"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message" className="font-light">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell me more about your project or idea..."
                      rows={6}
                      required
                      className="font-light resize-none"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-foreground text-background hover:bg-foreground/90 font-light transition-all duration-200"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <Card className="border-border card-highlight">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-light text-foreground mb-6">
                  Contact Information
                </h3>
                <div className="space-y-6">
                  {contactInfo.map((item, index) => {
                    const Icon = item.icon;
                    const content = (
                      <div className="flex items-center space-x-4 p-4 rounded-lg hover:bg-accent transition-colors duration-200">
                        <div className="flex-shrink-0">
                          <Icon className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground font-light">{item.label}</p>
                          <p className="text-foreground font-light text-sm sm:text-base">{item.value}</p>
                        </div>
                      </div>
                    );
                    
                    return item.link ? (
                      <a key={index} href={item.link} className="block">
                        {content}
                      </a>
                    ) : (
                      <div key={index}>
                        {content}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card className="border-border card-highlight">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-light text-foreground mb-6">
                  Connect with Me
                </h3>
                <div className="flex flex-wrap gap-4 sm:gap-6">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center justify-center w-12 h-12 rounded-lg bg-accent hover:bg-accent/80 text-muted-foreground ${social.color} transition-all duration-200`}
                        aria-label={social.label}
                      >
                        <Icon className="w-6 h-6" />
                      </a>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Availability */}
            <Card className="border-border card-highlight">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-light text-foreground mb-4">
                  Availability
                </h3>
                <p className="text-muted-foreground font-light mb-4 text-sm sm:text-base">
                  I'm currently open to new opportunities and collaborations. 
                  Response time is typically within 24 hours.
                </p>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-muted-foreground font-light">Available for new projects</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;