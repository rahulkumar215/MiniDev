import React from "react";
import { Timeline } from "@/components/ui/timeline";
import { Badge } from "./ui/badge";
import { BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";

// Logos
import BrainstormingLogo from "@/assets/process/Brainstorming.svg?react";
import DeploymentLogo from "@/assets/process/Deployment.svg?react";
import DesignLogo from "@/assets/process/Design.svg?react";
import DevelopmentLogo from "@/assets/process/Development.svg?react";
import ProblemUnderstandingLogo from "@/assets/process/problem-understanding.svg?react";
import RequirementGatheringLogo from "@/assets/process/requirement-gathering.svg?react";
import TestingLogo from "@/assets/process/Testing.svg?react";
import TrainingLogo from "@/assets/process/Training.svg?react";

// Reusable motion variant
const fadeSlide = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Reusable badge renderer
const BadgeList = ({ items }) => (
  <div className="mb-8 flex flex-wrap gap-3 text-xs sm:text-sm">
    {items.map((item) => (
      <Badge
        key={item}
        className="flex items-center gap-2 bg-violet-100 dark:bg-violet-900/40 
                   text-violet-700 dark:text-violet-300 border border-violet-300 
                   dark:border-violet-700"
      >
        <BadgeCheck size={16} /> {item}
      </Badge>
    ))}
  </div>
);

export function ProcessTimeline() {
  const processSteps = [
    // ---------------------------
    // 01. Problem Understanding
    // ---------------------------
    {
      title: "Problem Understanding",
      content: (
        <motion.div
          initial="hidden"
          whileInView="show"
          variants={fadeSlide}
          viewport={{ once: true }}
          className=""
        >
          <p className="text-xs sm:text-sm md:text-base mb-6 text-neutral-600 dark:text-neutral-300 leading-relaxed">
            We start by deeply understanding your business challenges, goals,
            and requirements through detailed consultations.
          </p>

          <BadgeList
            items={[
              "Stakeholder interviews",
              "Business analysis",
              "Goal definition",
              "Success metrics",
            ]}
          />

          <ProblemUnderstandingLogo className="w-full rounded-none! md:rounded-full p-1 !border-none !shadow-none md:border md:shadow-md object-cover h-fit md:h-72" />
        </motion.div>
      ),
    },

    // ---------------------------
    // 02. Requirement Gathering
    // ---------------------------
    {
      title: "Requirement Gathering",
      content: (
        <motion.div
          initial="hidden"
          whileInView="show"
          variants={fadeSlide}
          viewport={{ once: true }}
          className=""
        >
          <p className="text-xs sm:text-sm md:text-base mb-6 text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Comprehensive documentation of functional and technical requirements
            to create a clear project roadmap.
          </p>

          <BadgeList
            items={[
              "Technical specifications",
              "User stories",
              "Feature prioritization",
              "Timeline planning",
            ]}
          />

          <RequirementGatheringLogo className="w-full rounded-none! md:rounded-full p-1 !border-none !shadow-none md:border md:shadow-md object-cover h-fit md:h-72" />
        </motion.div>
      ),
    },

    // ---------------------------
    // 03. Brainstorming & Strategy
    // ---------------------------
    {
      title: "Brainstorming & Strategy",
      content: (
        <motion.div
          initial="hidden"
          whileInView="show"
          variants={fadeSlide}
          viewport={{ once: true }}
          className=""
        >
          <p className="text-xs sm:text-sm md:text-base mb-6 text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Collaborative ideation sessions to explore innovative solutions and
            define the optimal technical approach.
          </p>

          <BadgeList
            items={[
              "Solution architecture",
              "Technology selection",
              "Risk assessment",
              "Resource planning",
            ]}
          />

          <BrainstormingLogo className="w-full rounded-none! md:rounded-full p-1 !border-none !shadow-none md:border md:shadow-md object-cover h-fit md:h-72" />
        </motion.div>
      ),
    },

    // ---------------------------
    // 04. Design & Wireframing
    // ---------------------------
    {
      title: "Design & Wireframing",
      content: (
        <motion.div
          initial="hidden"
          whileInView="show"
          variants={fadeSlide}
          viewport={{ once: true }}
          className=""
        >
          <p className="text-xs sm:text-sm md:text-base mb-6 text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Creating intuitive user experiences with detailed wireframes,
            mockups, and interactive prototypes.
          </p>

          <BadgeList
            items={[
              "User experience design",
              "Interface mockups",
              "Prototype development",
              "Design system creation",
            ]}
          />

          <DesignLogo className="w-full rounded-none! md:rounded-full p-1 !border-none !shadow-none md:border md:shadow-md object-cover h-fit md:h-72" />
        </motion.div>
      ),
    },

    // ---------------------------
    // 05. Development
    // ---------------------------
    {
      title: "Development",
      content: (
        <motion.div
          initial="hidden"
          whileInView="show"
          variants={fadeSlide}
          viewport={{ once: true }}
          className=""
        >
          <p className="text-xs sm:text-sm md:text-base mb-6 text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Agile development process with regular updates, code reviews, and
            continuous integration practices.
          </p>

          <BadgeList
            items={[
              "Sprint planning",
              "Code development",
              "Regular reviews",
              "Version control",
            ]}
          />

          <DevelopmentLogo className="w-full rounded-none! md:rounded-full p-1 !border-none !shadow-none md:border md:shadow-md object-cover h-fit md:h-72" />
        </motion.div>
      ),
    },

    // ---------------------------
    // 06. Testing & Feedback
    // ---------------------------
    {
      title: "Testing & Feedback",
      content: (
        <motion.div
          initial="hidden"
          whileInView="show"
          variants={fadeSlide}
          viewport={{ once: true }}
          className=""
        >
          <p className="text-xs sm:text-sm md:text-base mb-6 text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Comprehensive testing including unit tests, integration tests, and
            user acceptance testing.
          </p>

          <BadgeList
            items={[
              "Quality assurance",
              "Bug fixes",
              "Performance testing",
              "User feedback incorporation",
            ]}
          />

          <TestingLogo className="w-full rounded-none! md:rounded-full p-1 !border-none !shadow-none md:border md:shadow-md object-cover h-fit md:h-72" />
        </motion.div>
      ),
    },

    // ---------------------------
    // 07. Deployment
    // ---------------------------
    {
      title: "Deployment",
      content: (
        <motion.div
          initial="hidden"
          whileInView="show"
          variants={fadeSlide}
          viewport={{ once: true }}
          className=""
        >
          <p className="text-xs sm:text-sm md:text-base mb-6 text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Smooth deployment to production environments with monitoring,
            backup, and rollback strategies.
          </p>

          <BadgeList
            items={[
              "Production deployment",
              "Performance monitoring",
              "Backup setup",
              "Go-live support",
            ]}
          />

          <DeploymentLogo className="w-full rounded-none! md:rounded-full p-1 !border-none !shadow-none md:border md:shadow-md object-cover h-fit md:h-72" />
        </motion.div>
      ),
    },

    // ---------------------------
    // 08. Training & Support
    // ---------------------------
    {
      title: "Training & Support",
      content: (
        <motion.div
          initial="hidden"
          whileInView="show"
          variants={fadeSlide}
          viewport={{ once: true }}
          className=""
        >
          <p className="text-xs sm:text-sm md:text-base mb-6 text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Comprehensive training for your team and ongoing support to ensure
            successful adoption.
          </p>

          <BadgeList
            items={[
              "User training",
              "Documentation",
              "Technical support",
              "Maintenance planning",
            ]}
          />

          <TrainingLogo className="w-full rounded-none! md:rounded-full p-1 border-none! shadow-none! md:border md:shadow-md object-cover h-fit md:h-72" />
        </motion.div>
      ),
    },
  ];

  return (
    <div className="w-full bg-white dark:bg-black">
      <div className="mx-auto max-w-7xl px-0 md:px-6">
        <Timeline data={processSteps} />
      </div>
    </div>
  );
}
