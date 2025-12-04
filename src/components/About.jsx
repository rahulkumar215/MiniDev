import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Code2,
  Database,
  Cloud,
  Smartphone,
  Palette,
  Shield,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import PairProgramming from "@/assets/pair_programming.svg?react";
// src/assets/logos folder
import ReactLogo from "@/assets/logos/React.svg?react";
import TypescriptLogo from "@/assets/logos/TypeScript.svg?react";
import MaterialUILogo from "@/assets/logos/Material UI.svg?react";
import ReduxLogo from "@/assets/logos/Redux.svg?react";
import MongoLogo from "@/assets/logos/MongoDB.svg?react";
import BootstrapLogo from "@/assets/logos/Bootstrap.svg?react";
import NextLogo from "@/assets/logos/Next.js.svg?react";
import NodeLogo from "@/assets/logos/Node.js.svg?react";
import ExpressLogo from "@/assets/logos/Express.svg?react";
import AwsLogo from "@/assets/logos/AWS.svg?react";
import JestLogo from "@/assets/logos/Jest.svg?react";
import TailwindCSSLogo from "@/assets/logos/Tailwind CSS.svg?react";

const technologies = [
  { name: "MongoDB", icon: MongoLogo },
  { name: "Express", icon: ExpressLogo },
  { name: "React", icon: ReactLogo },
  { name: "Node.js", icon: NodeLogo },
  {
    name: "Tailwind CSS",
    icon: TailwindCSSLogo,
  },
  {
    name: "Jest",
    icon: JestLogo,
  },
  { name: "TypeScript", icon: TypescriptLogo },
  { name: "Material UI", icon: MaterialUILogo },
  { name: "Redux", icon: ReduxLogo },
  { name: "Bootstrap", icon: BootstrapLogo },
  { name: "Next.js", icon: NextLogo },
  { name: "AWS", icon: AwsLogo },
];

export const About = () => {
  return (
    <section id="about" className="relative min-h-screen px-4">
      <div className="container mx-auto container-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="outline" className="mb-4">
                About MiniDev
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold">
                We Build Digital
                <span className="gradient-text"> Excellence</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground text-balance">
                MiniDev is a passionate team of developers, designers, and
                digital strategists dedicated to crafting exceptional web
                experiences that drive business growth.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-violet-600 rounded -skew-x-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold italic mb-2">Our Mission</h3>
                  <p className=" text-sm sm:text-base  text-muted-foreground italic">
                    To empower businesses with cutting-edge technology solutions
                    that are scalable, secure, and user-centric.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-violet-600 rounded -skew-x-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <Code2 className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold italic mb-2">Our Approach</h3>
                  <p className=" text-sm sm:text-base  text-muted-foreground italic">
                    We combine industry best practices with innovative thinking
                    to deliver solutions that exceed expectations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tech Stack Visual */}
          <div className="relative">
            <PairProgramming className="w-full h-auto animate-float" />
            <div className="absolute inset-0 bg-gradient-secondary opacity-10 blur-2xl rounded-2xl" />
          </div>
        </div>

        {/* Technologies */}
        <section
          id="technologies"
          className="py-20 bg-gradient-to-b from-white min-h-screen via-purple-50/50 to-white dark:from-slate-950 dark:via-purple-950/20 dark:to-slate-950"
        >
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance">
                Technologies We <span className="gradient-text">Master</span>
              </h2>
              <p className="text-sm md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-balance">
                We leverage cutting-edge technologies and frameworks to build
                scalable, performant, and modern applications
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12">
              {technologies.map((tech) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={tech.name}
                    className="group flex flex-col items-center justify-center rounded-2xl bg-white dark:bg-slate-800/50   dark:border-purple-900/30  transition-all duration-300 "
                  >
                    <div className="flex items-center justify-center mb-4 rounded-xl ">
                      <Icon className="w-12 h-12 md:size-14 transition-opacity duration-300" />
                    </div>

                    <p className="font-medium text-gray-900 dark:text-white text-center text-sm md:text-base   transition-colors duration-300">
                      {tech.name}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
};
