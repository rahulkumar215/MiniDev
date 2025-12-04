import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Search,
  FileText,
  Lightbulb,
  Palette,
  Code,
  TestTube,
  Rocket,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import Teaching from "@/assets/teaching.svg?react";
import DataAnalysis from "@/assets/data-analysis.svg?react";
import AnalyticSetup from "@/assets/analytic-setup.svg?react";
import { ProcessTimeline } from "./ProcessTimeline";
import { motion } from "framer-motion";

const processSteps = [
  {
    step: "01",
    icon: Search,
    title: "Problem Understanding",
    description:
      "Deep dive into your business challenges and requirements to understand the core problem.",
    color: "text-blue-400",
  },
  {
    step: "02",
    icon: FileText,
    title: "Requirement Gathering",
    description:
      "Detailed analysis of functional and technical requirements with stakeholder interviews.",
    color: "text-purple-400",
  },
  {
    step: "03",
    icon: Lightbulb,
    title: "Brainstorming & Strategy",
    description:
      "Creative ideation sessions to explore innovative solutions and technical approaches.",
    color: "text-cyan-400",
  },
  {
    step: "04",
    icon: Palette,
    title: "Design & Wireframing",
    description:
      "User-centered design process with wireframes, prototypes, and visual mockups.",
    color: "text-pink-400",
  },
  {
    step: "05",
    icon: Code,
    title: "Development",
    description:
      "Agile development with clean code practices, regular commits, and code reviews.",
    color: "text-green-400",
  },
  {
    step: "06",
    icon: TestTube,
    title: "Testing & Feedback",
    description:
      "Comprehensive testing including unit tests, integration tests, and user acceptance testing.",
    color: "text-orange-400",
  },
  {
    step: "07",
    icon: Rocket,
    title: "Deployment",
    description:
      "Seamless deployment with CI/CD pipelines, monitoring, and performance optimization.",
    color: "text-red-400",
  },
  {
    step: "08",
    icon: GraduationCap,
    title: "Training & Support",
    description:
      "User training, documentation, and ongoing support to ensure successful adoption.",
    color: "text-indigo-400",
  },
];

export const OurProcess = () => {
  return (
    <section id="process" className="min-h-screen px-4">
      <div className="container mx-auto container-padding">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Our Process
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            How We Transform
            <span className="gradient-text"> Ideas Into Reality</span>
          </h2>
          <p className="text-sm sm:text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
            Our proven 8-step process ensures every project is delivered on
            time, within budget, and exceeds expectations.
          </p>
        </div>

        {/* Process Illustration */}
        <div className="relative">
          <div className="max-w-xl mx-auto">
            {/* <Teaching className="w-full h-auto animate-float" /> */}
            {/* <DataAnalysis className="w-full h-auto animate-float" /> */}
            <AnalyticSetup className="w-full h-auto animate-float" />
          </div>
        </div>

        <ProcessTimeline />

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16 mb-16"
        >
          <div className="glass rounded-2xl p-8 max-w-xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Ready to <span className="gradient-text">Get Started</span>?
            </h3>
            <p className="text-muted-foreground mb-6">
              Let's discuss your project and see how our process can bring your
              vision to life.
            </p>
            <a href="#contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className=" text-white text-sm cursor-pointer py-2 px-6 rounded-lg transition-all duration-300 bg-violet-600 hover:bg-violet-700"
              >
                <span className="flex">
                  Start Your Project
                  <ArrowRight className="ml-2 w-5 h-5" />
                </span>
              </motion.button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
