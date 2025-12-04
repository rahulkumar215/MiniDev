import * as React from "react";
import { motion } from "framer-motion";
import {
  Palette,
  Settings,
  Shield,
  GraduationCap,
  Heart,
  Rocket,
  Zap,
  Clock,
  CheckCircle,
} from "lucide-react";
import {
  TrendingUp,
  Database,
  Globe,
  Smartphone,
  Code,
  Lock,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Beautiful, intuitive interfaces that users love to interact with",
    color: "text-pink-500",
    bgColor: "bg-pink-50",
    decorColor: "bg-pink-400",
  },
  {
    icon: Settings,
    title: "Workflow Consulting",
    description: "Optimize your business processes with our expert guidance",
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    decorColor: "bg-blue-500",
  },
  {
    icon: Shield,
    title: "Maintenance & Support",
    description: "24/7 support and ongoing maintenance for peace of mind",
    color: "text-green-500",
    bgColor: "bg-green-50",
    decorColor: "bg-green-400",
  },
  {
    icon: GraduationCap,
    title: "Training & Onboarding",
    description: "Comprehensive training to get your team up to speed",
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    decorColor: "bg-purple-500",
  },
  {
    icon: Heart,
    title: "Client-Centric Approach",
    description: "Your success is our priority. We build lasting partnerships",
    color: "text-red-500",
    bgColor: "bg-red-50",
    decorColor: "bg-red-400",
  },
  {
    icon: Rocket,
    title: "Scalable Solutions",
    description: "Future-proof applications that grow with your business",
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    decorColor: "bg-orange-400",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description: "Rapid development cycles without compromising quality",
    color: "text-yellow-500",
    bgColor: "bg-yellow-50",
    decorColor: "bg-yellow-400",
  },
  {
    icon: Clock,
    title: "Agile Development",
    description: "Flexible, iterative approach for faster time-to-market",
    color: "text-indigo-500",
    bgColor: "bg-indigo-50",
    decorColor: "bg-indigo-500",
  },
];

const rotations = [
  "rotate-3",
  "-rotate-2",
  "rotate-1",
  "-rotate-3",
  "rotate-2",
  "-rotate-1",
  "rotate-3",
  "-rotate-2",
];

const decorPositions = [
  { top: "-8px", right: "20px" },
  { top: "-12px", right: "30px" },
  { top: "-10px", right: "25px" },
  { top: "-15px", right: "35px" },
  { top: "-8px", right: "22px" },
  { top: "-12px", right: "28px" },
  { top: "-10px", right: "32px" },
  { top: "-14px", right: "24px" },
];

const applicationTypes = [
  {
    name: "ERP Solutions",
    icon: Database,
    color: "bg-purple-600 text-white",
  },
  { name: "CRM Systems", icon: Heart, color: "bg-pink-600 text-white" },
  {
    name: "SaaS Platforms",
    icon: Globe,
    color: "bg-blue-600 text-white",
  },
  {
    name: "Web Applications",
    icon: Code,
    color: "bg-green-600 text-white",
  },
  {
    name: "Mobile Apps",
    icon: Smartphone,
    color: "bg-orange-600 text-white",
  },
  {
    name: "API Development",
    icon: Zap,
    color: "bg-yellow-600 text-white",
  },
  {
    name: "E-commerce",
    icon: TrendingUp,
    color: "bg-cyan-600 text-white",
  },
  {
    name: "Security Solutions",
    icon: Lock,
    color: "bg-red-600 text-white",
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="min-h-screen px-4">
      <div className="container-padding mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose <span className="gradient-text">MiniDev</span>?
          </h2>
          <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-balance">
            We combine technical expertise with business acumen to deliver
            solutions that not only work beautifully but also drive real
            results.
          </p>
        </motion.div>

        {/* Pin Board Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 auto-rows-max mb-16 perspective">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const rotation = rotations[index % rotations.length];
            const decorPos = decorPositions[index % decorPositions.length];

            return (
              <div
                key={index}
                className={`relative ${rotation} transition-transform hover:rotate-0 duration-300 h-fit`}
              >
                {/* Decorative Circle */}
                <div
                  className={`absolute ${feature.decorColor} w-12 h-12 rounded-full`}
                  style={{
                    top: `${decorPos.top}`,
                    right: `${decorPos.right}`,
                  }}
                />

                {/* Card */}
                <div
                  className={`${feature.bgColor} rounded-2xl p-6 shadow-lg h-full flex flex-col border border-white/50`}
                >
                  {/* Icon */}
                  <div className="mb-4">
                    <Icon className={`w-8 h-8 ${feature.color}`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Application Types */}
        <div className="text-center min-h-screen flex items-center justify-center flex-col">
          <h3 className="text-4xl md:text-5xl font-bold mb-12">
            <span className="gradient-text">Specialized</span> In Building
          </h3>

          {/* Primary Types */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Badge
              className={`px-4 py-2 text-base font-semibold bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600  hover:scale-105 transition-transform`}
            >
              ERP & CRM Solutions
            </Badge>
            <Badge
              className={`px-4 py-2 text-base font-semibold bg-linear-to-r from-orange-600  to-amber-400  hover:scale-105 transition-transform`}
            >
              Full Stack Web Apps
            </Badge>
          </div>

          {/* Secondary Types */}
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {applicationTypes.map((type, index) => (
              <div
                key={type.name}
                className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full ${type.color} border border-border/50 hover:scale-105 transition-all duration-200 cursor-default`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <type.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{type.name}</span>
              </div>
            ))}
          </div>

          {/* Fast Turnaround Highlight */}
          <div className="mt-12 p-8 rounded-2xl  border border-violet-600/20 bg-linear-to-br from-indigo-600  to-violet-500 shadow-md max-w-md mx-auto mb-16">
            <div className="size-12 text-violet-600 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="size-6" />
            </div>
            <h4 className="text-xl font-bold mb-2 text-white">
              Fast Turnaround
            </h4>
            <p className="text-gray-200">
              Average project delivery in 4 weeks with agile methodology and
              continuous feedback.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
