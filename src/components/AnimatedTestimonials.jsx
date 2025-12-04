import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import { Star } from "lucide-react";

export function AnimatedTestimonial() {
  const testimonials = [
    {
      quote:
        "MiniDev transformed our business with their innovative SaaS platform. The team's expertise and dedication exceeded our expectations. Our productivity increased by 300% after implementation.",
      name: "Ion Johnson",
      designation: "CEO at TechStart Inc.",
      project: "Custom SaaS Platform",
      src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=face",
      rating: 5,
    },
    {
      quote:
        "Outstanding work on our e-commerce platform. The attention to detail and technical excellence is remarkable. MiniDev delivered exactly what we envisioned and more.",
      name: "Michael Chen",
      designation: "CTO at GrowthLab",
      project: "E-commerce Solution",
      src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      rating: 5,
    },
    {
      quote:
        "The CRM system MiniDev built for us has revolutionized our patient management. Their understanding of healthcare workflows is impressive. Highly recommended!",
      name: "Emily Rodriguez",
      designation: "Founder at HealthPlus",
      project: "Healthcare CRM",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      rating: 5,
    },
    {
      quote:
        "MiniDev's supply chain solution gave us the visibility we desperately needed. The real-time tracking and analytics have saved us thousands in operational costs.",
      name: "David Thompson",
      designation: "Operations Manager at LogiCorp",
      project: "Supply Chain System",
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      rating: 5,
    },
    {
      quote:
        "The learning management system exceeded all our requirements. Student engagement improved dramatically, and the analytics help us continuously improve our courses.",
      name: "Lisa Wang",
      designation: "Marketing Director at EduFlow",
      project: "LMS Platform",
      src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face",
      rating: 5,
    },
    {
      quote:
        "The POS system has streamlined our entire operation. From order management to inventory tracking, everything is seamless. Our staff loves how intuitive it is.",
      name: "Angela Kim",
      designation: "Restaurant Owner at Fusion Bistro",
      project: "Restaurant POS",
      src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop&crop=face",
      rating: 5,
    },
  ];

  return (
    <div className="w-full bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-950 dark:to-black py-20 px-4">
      <div className="mx-auto max-w-7xl px-6 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white">
          Trusted by <span className="gradient-text">Industry Leaders</span>
        </h2>
        <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
          Don't just take our word for it — hear from the companies who've
          transformed their business with MiniDev.
        </p>
      </div>

      <AnimatedTestimonials
        testimonials={testimonials.map((t) => ({
          quote: t.quote,
          name: t.name,
          designation: t.designation,
          src: t.src,
          content: (
            <div className="space-y-6">
              {/* 5-Star Rating */}
              <div className="flex justify-center gap-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-yellow-500 text-yellow-500"
                  />
                ))}
              </div>

              {/* Testimonial Quote */}
              <p className="text-lg md:text-xl font-medium text-neutral-700 dark:text-neutral-200 leading-relaxed">
                "{t.quote}"
              </p>

              {/* Project Highlight */}
              <div className="inline-block rounded-full bg-blue-100 dark:bg-blue-900/50 px-4 py-2 text-sm font-medium text-blue-700 dark:text-blue-300">
                {t.project}
              </div>

              {/* Name & Title */}
              <div>
                <h4 className="text-lg font-semibold text-neutral-900 dark:text-white">
                  {t.name}
                </h4>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {t.designation}
                </p>
              </div>
            </div>
          ),
        }))}
      />

      {/* Trust Indicators */}
      <div className="mt-16 text-center">
        <h3 className="text-2xl font-bold mb-8">
          Trusted by <span className="gradient-text">50+ Companies</span>
        </h3>

        {/* Company Logos Placeholder */}
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 md:gap-10 lg:gap-12">
          <div className="px-4 py-2 bg-gray-200 rounded-full text-black flex items-center justify-center">
            <span className="text-xs font-semibold">TechStart</span>
          </div>
          <div className="px-4 py-2 bg-gray-200 rounded-full text-black flex items-center justify-center">
            <span className="text-xs font-semibold">E-Commerce+</span>
          </div>
          <div className="px-4 py-2 bg-gray-200 rounded-full text-black flex items-center justify-center">
            <span className="text-xs font-semibold">Healthcare</span>
          </div>
          <div className="px-4 py-2 bg-gray-200 rounded-full text-black flex items-center justify-center">
            <span className="text-xs font-semibold">DataInsights</span>
          </div>
          <div className="px-4 py-2 bg-gray-200 rounded-full text-black flex items-center justify-center">
            <span className="text-xs font-semibold">FitLife</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold gradient-text">98%</div>
            <div className="text-sm text-muted-foreground">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold gradient-text">50+</div>
            <div className="text-sm text-muted-foreground">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold gradient-text">4.9</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold gradient-text">24/7</div>
            <div className="text-sm text-muted-foreground">Support</div>
          </div>
        </div>
      </div>
    </div>
  );
}
