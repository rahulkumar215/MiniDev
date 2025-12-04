import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import {
  ExternalLink,
  Github,
  ArrowRight,
  Zap,
  Users,
  TrendingUp,
  Shield,
  Smartphone,
  Globe,
} from "lucide-react";
import { cx } from "class-variance-authority";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Full Stack Web App",
    description:
      "Modern e-commerce solution with advanced inventory management and analytics.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    features: [
      "Real-time inventory",
      "Payment processing",
      "Admin dashboard",
      "Mobile responsive",
    ],
    results: "300% increase in online sales",
    client: "RetailCorp",
    timeline: "8 weeks",
    caseStudy: {
      challenge:
        "The client needed a complete digital transformation of their retail business with real-time inventory management and seamless payment processing.",
      solution:
        "We built a comprehensive e-commerce platform with modern UI/UX, integrated payment systems, and robust backend architecture.",
      results: [
        "300% increase in online sales",
        "50% reduction in cart abandonment",
        "99.9% uptime achieved",
      ],
    },
  },
  {
    id: 2,
    title: "SaaS Analytics Dashboard",
    category: "SaaS Platform",
    description:
      "Comprehensive analytics platform for businesses to track KPIs and generate insights.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "AWS"],
    features: [
      "Real-time analytics",
      "Custom reports",
      "Data visualization",
      "API integrations",
    ],
    results: "40+ enterprise clients onboarded",
    client: "DataInsights Inc",
    timeline: "12 weeks",
    caseStudy: {
      challenge:
        "Enterprise clients needed a unified dashboard to visualize complex data from multiple sources with real-time updates.",
      solution:
        "We developed a scalable SaaS platform with advanced data visualization, custom reporting, and seamless third-party integrations.",
      results: [
        "40+ enterprise clients onboarded",
        "2M+ data points processed daily",
        "95% client retention rate",
      ],
    },
  },
  {
    id: 3,
    title: "Healthcare CRM System",
    category: "CRM Solution",
    description:
      "HIPAA-compliant CRM system for healthcare providers with patient management.",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop",
    technologies: ["React", "Python", "PostgreSQL", "AWS"],
    features: [
      "Patient records",
      "Appointment scheduling",
      "HIPAA compliance",
      "Reporting tools",
    ],
    results: "60% improvement in patient flow",
    client: "MedHealth Systems",
    timeline: "10 weeks",
    caseStudy: {
      challenge:
        "Healthcare provider needed a secure, HIPAA-compliant system to manage patient records and streamline operations.",
      solution:
        "We created a comprehensive CRM with advanced security features, automated workflows, and intuitive user interface.",
      results: [
        "60% improvement in patient flow",
        "40% reduction in administrative time",
        "100% HIPAA compliance achieved",
      ],
    },
  },
  {
    id: 4,
    title: "Mobile Fitness App",
    category: "Mobile Application",
    description:
      "Cross-platform fitness app with workout tracking, nutrition planning, and social features.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
    technologies: ["React Native", "Node.js", "Firebase", "Stripe"],
    features: [
      "Workout tracking",
      "Nutrition plans",
      "Social sharing",
      "In-app purchases",
    ],
    results: "100K+ downloads in 6 months",
    client: "FitLife Solutions",
    timeline: "14 weeks",
    caseStudy: {
      challenge:
        "Client wanted to create an engaging fitness app that would motivate users through social features and personalized plans.",
      solution:
        "We built a cross-platform mobile app with gamification, social features, and AI-powered workout recommendations.",
      results: [
        "100K+ downloads in 6 months",
        "4.8/5 app store rating",
        "80% user retention rate",
      ],
    },
  },
];

const categories = [
  "All",
  "Full Stack Web App",
  "SaaS Platform",
  "CRM Solution",
  "Mobile Application",
];

export const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="portfolio" className="min-h-screen px-4">
      <div className="container mx-auto container-padding">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Our Portfolio
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Success Stories &
            <span className="gradient-text"> Case Studies</span>
          </h2>
          <p className="text-sm sm:text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
            Explore our portfolio of successful projects and see how we've
            helped businesses transform their digital presence.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className={
                selectedCategory === category ? "btn-hero" : "hover:bg-muted"
              }
              onClick={() => setSelectedCategory(category)}
              className={cx(
                "rounded-full",
                selectedCategory === category &&
                  "bg-violet-600 text-white hover:bg-violet-700"
              )}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              className="card-gradient gap-0 card-hover overflow-hidden group p-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Category Badge */}
                <Badge className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm">
                  {project.category}
                </Badge>

                {/* Quick Links */}
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    size="sm"
                    className="bg-white/20 backdrop-blur-sm hover:bg-white/30"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    className="bg-white/20 backdrop-blur-sm hover:bg-white/30"
                  >
                    <Github className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-4">
                <h3 className="text-xl gradient-text font-semibold mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      className="bg-muted/50 rounded-full text-black text-xs font-medium"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Results */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-0">
                  <Badge className="text-xs text-primary italic bg-white border border-violet-600/20  text-violet-600 font-semibold">
                    {project.results}
                  </Badge>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="group"
                        className=" group-hover:text-white group-hover:bg-violet-700"
                      >
                        Case Study
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                      <div className="space-y-6">
                        {/* Header */}
                        <div className="relative h-48 rounded-xl overflow-hidden">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                          <div className="absolute bottom-4 left-4">
                            <h3 className="text-2xl font-bold text-white mb-1">
                              {project.title}
                            </h3>
                            <p className="text-white/80">
                              {project.client} • {project.timeline}
                            </p>
                          </div>
                        </div>

                        {/* Case Study Content */}
                        <div className="grid md:grid-cols-3 gap-6">
                          <div>
                            <div className="flex items-center space-x-2 mb-3">
                              <Shield className="w-5 h-5 text-primary" />
                              <h4 className="font-semibold">Challenge</h4>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {project.caseStudy.challenge}
                            </p>
                          </div>

                          <div>
                            <div className="flex items-center space-x-2 mb-3">
                              <Zap className="w-5 h-5 text-accent" />
                              <h4 className="font-semibold">Solution</h4>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {project.caseStudy.solution}
                            </p>
                          </div>

                          <div>
                            <div className="flex items-center space-x-2 mb-3">
                              <TrendingUp className="w-5 h-5 text-green-400" />
                              <h4 className="font-semibold">Results</h4>
                            </div>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              {project.caseStudy.results.map((result, i) => (
                                <li
                                  key={i}
                                  className="flex items-start space-x-2"
                                >
                                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                                  <span>{result}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Technologies & Features */}
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold mb-3">
                              Technologies Used
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {project.technologies.map((tech) => (
                                <Badge key={tech} variant="outline">
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-3">Key Features</h4>
                            <div className="grid grid-cols-2 gap-2">
                              {project.features.map((feature) => (
                                <div
                                  key={feature}
                                  className="flex items-center space-x-2 text-sm"
                                >
                                  <div className="w-2 h-2 bg-primary rounded-full" />
                                  <span>{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="p-8 rounded-2xl bg-gradient-card  max-w-2xl mx-auto">
            {/* <div className="flex justify-center space-x-4 mb-6">
              <div className="w-12 h-12 bg-linear-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div className="w-12 h-12 bg-linear-to-r from-sky-500 to-blue-500 rounded-full flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div className="w-12 h-12 bg-linear-to-r from-violet-500 to-indigo-500 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div> */}
            <h3 className="text-2xl font-bold mb-4">
              Ready to Start Your{" "}
              <span className="gradient-text">Success Story</span>?
            </h3>
            <p className="text-muted-foreground mb-6">
              Join our growing list of satisfied clients and transform your
              business with a custom digital solution.
            </p>
            <a href="#contact">
              <Button className="btn-hero bg-violet-600 hover:bg-violet-700 text-white">
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
