import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// IMPORT SVG LOGOS AS REACT COMPONENTS
import CloudSolutionsLogo from "@/assets/service/CloudSolutions.svg?react";
import ECommerceSolutionsLogo from "@/assets/service/ECommerce.svg?react";
import ERPCRMSolutionsLogo from "@/assets/service/ERPCRM.svg?react";
import FullStackSolutionsLogo from "@/assets/service/FullStackWebsite.svg?react";
import SaaSSolutionsLogo from "@/assets/service/SaaS.svg?react";
import WebDevSolutionsLogo from "@/assets/service/WebDevelopment.svg?react";
import { ArrowRight } from "lucide-react";

/* ---------------------------------------------------
   UPDATED SERVICES DATA WITH FEATURES + SVG LOGO
---------------------------------------------------- */

const services = [
  {
    id: 1,
    title: "Custom Web Development",
    description:
      "Tailored and high-performance web applications built with modern frameworks and industry best practices.",
    features: [
      "React & Next.js",
      "TypeScript",
      "PWAs",
      "Performance Optimization",
    ],
    image: WebDevSolutionsLogo,
  },
  {
    id: 2,
    title: "SaaS Platform Development",
    description:
      "Build scalable multi-tenant SaaS applications with billing, authentication, and automation.",
    features: [
      "Multi-tenant Architecture",
      "Payment Integration",
      "User Management",
      "API Development",
    ],
    image: SaaSSolutionsLogo,
  },
  {
    id: 3,
    title: "ERP & CRM Solutions",
    description:
      "Streamline operations with customized ERP and CRM systems tailored to your business workflows.",
    features: [
      "Process Automation",
      "Analytics & Insights",
      "Custom Reporting",
      "Integration APIs",
    ],
    image: ERPCRMSolutionsLogo,
  },
  {
    id: 4,
    title: "Full-Stack Development",
    description:
      "End-to-end engineering solutions from UI development to backend, databases, and DevOps.",
    features: [
      "Frontend Engineering",
      "Backend APIs",
      "Database Design",
      "DevOps Setup",
    ],
    image: FullStackSolutionsLogo,
  },
  {
    id: 5,
    title: "Cloud Solutions",
    description:
      "Deploy and scale modern applications with cloud-optimized architectures and DevOps tooling.",
    features: [
      "AWS / Azure",
      "Container Deployment",
      "CI/CD Pipelines",
      "Monitoring & Alerts",
    ],
    image: CloudSolutionsLogo,
  },
  {
    id: 6,
    title: "E-commerce Development",
    description:
      "Build robust e-commerce platforms with payment systems, inventory automation, and SEO-friendly architecture.",
    features: [
      "Payment Integration",
      "Inventory Management",
      "Order Workflows",
      "SEO Optimization",
    ],
    image: ECommerceSolutionsLogo,
  },
];

/* ---------------------------------------------------
   COMPONENT
---------------------------------------------------- */

export function OurServices() {
  return (
    <section id="services" className="min-h-screen">
      <div className="container-padding mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-balance">
            From concept to deployment, we offer comprehensive development
            services to bring your digital vision to life.
          </p>
        </motion.div>

        {/* Services Alternating Layout */}
        <div className="py-12 px-4 sm:px-6 lg:px-8 bg-background">
          <div className="max-w-6xl mx-auto">
            <div className="space-y-6">
              {services.map((service, index) => {
                const isEven = index % 2 === 0;
                const Logo = service.image;

                return (
                  <div
                    key={service.id}
                    className={`flex flex-col gap-12 md:gap-16 items-center justify-between md:items-center ${
                      isEven ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* IMAGE AREA */}
                    <div
                      className={`w-fit md:w-1/2 flex justify-center  p-2 md:p-4  rounded-full  ${
                        isEven
                          ? "md:justify-start bg-linear-to-r from-gray-100 to-gray-50 md:rounded-tr-none md:rounded-br-none"
                          : "md:justify-end bg-linear-to-l from-gray-100 to-gray-50 md:rounded-tl-none md:rounded-bl-none"
                      }`}
                    >
                      <div className="relative w-60 h-60 md:w-80 md:h-80 overflow-hidden rounded-full bg-white flex items-center justify-center">
                        <Logo className="w-8/12" />
                      </div>
                    </div>

                    {/* TEXT AREA */}
                    <div className="flex-1 w-full md:w-1/2">
                      <h3 className="text-2xl md:text-3xl gradient-text font-bold mb-4">
                        {service.title}
                      </h3>
                      <p className="text-base md:text-lg text-foreground/75 mb-6">
                        {service.description}
                      </p>

                      {/* FEATURES */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {service.features.map((feature) => (
                          <Badge
                            key={feature}
                            variant="secondary"
                            className="px-3 py-1 text-sm"
                          >
                            {feature}
                          </Badge>
                        ))}
                      </div>

                      {/* <Button className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-2">
                        Learn More
                      </Button> */}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Need Something <span className="gradient-text">Custom</span>?
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground mb-6">
              Don't see exactly what you're looking for? We specialize in custom
              solutions tailored to your specific business needs.
            </p>
            <a href="#contact">
              <Button
                variant="hero"
                size="lg"
                className="bg-violet-600 hover:bg-violet-700 text-white"
              >
                Discuss Your Project
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
