// "use client";

// import React from "react";
// import { WobbleCard } from "@/components/ui/wobble-card";
// import {
//   Palette,
//   Settings,
//   Shield,
//   GraduationCap,
//   Heart,
//   Rocket,
//   Zap,
//   Clock,
// } from "lucide-react";

// const features = [
//   {
//     icon: Palette,
//     title: "UI/UX Design",
//     description:
//       "Beautiful, intuitive interfaces that users love to interact with",
//     accent: "from-pink-500/20 to-purple-500/10",
//     accentIcon: "text-pink-500",
//   },
//   {
//     icon: Settings,
//     title: "Workflow Consulting",
//     description: "Optimize your business processes with our expert guidance",
//     accent: "from-blue-500/20 to-cyan-500/10",
//     accentIcon: "text-blue-500",
//   },
//   {
//     icon: Shield,
//     title: "Maintenance & Support",
//     description: "24/7 support and ongoing maintenance for peace of mind",
//     accent: "from-green-500/20 to-emerald-500/10",
//     accentIcon: "text-green-500",
//   },
//   {
//     icon: GraduationCap,
//     title: "Training & Onboarding",
//     description: "Comprehensive training to get your team up to speed",
//     accent: "from-purple-500/20 to-pink-500/10",
//     accentIcon: "text-purple-500",
//   },
//   {
//     icon: Heart,
//     title: "Client-Centric Approach",
//     description: "Your success is our priority. We build lasting partnerships",
//     accent: "from-red-500/20 to-rose-500/10",
//     accentIcon: "text-red-500",
//   },
//   {
//     icon: Rocket,
//     title: "Scalable Solutions",
//     description: "Future-proof applications that grow with your business",
//     accent: "from-orange-500/20 to-amber-500/10",
//     accentIcon: "text-orange-500",
//   },
//   {
//     icon: Zap,
//     title: "Fast Turnaround",
//     description: "Rapid development cycles without compromising quality",
//     accent: "from-yellow-500/20 to-lime-500/10",
//     accentIcon: "text-yellow-500",
//   },
//   {
//     icon: Clock,
//     title: "Agile Development",
//     description: "Flexible, iterative approach for faster time-to-market",
//     accent: "from-indigo-500/20 to-blue-500/10",
//     accentIcon: "text-indigo-500",
//   },
// ];

// export function FeaturesGridMinimal() {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto w-full p-6">
//       {features.map((feature, index) => {
//         const Icon = feature.icon;

//         return (
//           <WobbleCard
//             key={index}
//             containerClassName={`
//               col-span-1 min-h-[280px]
//               bg-neutral-900/50 backdrop-blur border border-white/10
//               transition-all duration-500 ease-out
//               hover:shadow-2xl hover:shadow-white/5
//               group
//             `}
//             className="relative overflow-hidden"
//           >
//             {/* Subtle gradient overlay that appears on hover */}
//             <div
//               className={`
//                 absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100
//                 transition-opacity duration-500 ${feature.accent}
//               `}
//             />

//             <div className="relative z-10 flex flex-col h-full p-8">
//               {/* Icon - monochrome → colored on hover */}
//               <div className="mb-6">
//                 <Icon
//                   className={`
//                     w-10 h-10 transition-all duration-500
//                     text-neutral-500 group-hover:scale-110
//                     group-hover:text-current ${feature.accentIcon}
//                   `}
//                 />
//               </div>

//               {/* Title */}
//               <h3
//                 className={`
//                   text-xl font-semibold text-white mb-3
//                   transition-all duration-500
//                   group-hover:text-white
//                 `}
//               >
//                 {feature.title}
//               </h3>

//               {/* Description */}
//               <p className="text-sm md:text-base text-neutral-400 leading-relaxed flex-1">
//                 {feature.description}
//               </p>
//             </div>
//           </WobbleCard>
//         );
//       })}
//     </div>
//   );
// }
