import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Code, Zap, Users } from "lucide-react";
import Programming from "@/assets/programming.svg?react";

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center hero-gradient overflow-hidden px-4 mb-16 sm:mb-0"
    >
      <div className="absolute top-0 -z-10 h-full w-full bg-white">
        <div className="absolute bottom-auto left-auto right-0 top-0 h-[500px] w-[500px] -translate-x-[30%] translate-y-[20%] rounded-full bg-[rgba(173,109,244,0.5)] opacity-50 blur-[80px]"></div>
      </div>
      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Illustration */}
          <div
            className="relative animate-slide-up flex items-center justify-center "
            style={{ animationDelay: "0.2s" }}
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[420px] md:max-w-[520px] lg:max-w-full">
              <Programming className="w-full h-auto animate-float" />
              {/* Floating Elements */}
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6 animate-slide-up">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm rounded-full px-3 py-1 border border-border/50">
              <Zap className="size-3 sm:size-4 text-violet-600" />
              <span className="text-xs sm:text-sm font-medium gradient-text">
                Premium IT Solutions
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold text-balance">
                Custom Web
                <br />
                <span className="gradient-text">Development</span>
                <br />
                That Scales
              </h1>
              <p className="hero-subtitle text-balance">
                We build powerful, scalable web applications, SaaS platforms,
                and enterprise solutions that transform your business vision
                into digital reality.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact">
                <Button className="btn-hero group">
                  Start Your Project
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">50+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">98%</div>
                <div className="text-sm text-muted-foreground">
                  Success Rate
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
