import React from "react";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { WhyChooseUsSection } from "../components/WhyChooseUs";
import { OurServices } from "../components/OurSevices";
import { OurProcess } from "../components/OurProcess";
import { Portfolio } from "../components/Portfolio";
import { AnimatedTestimonial } from "../components/AnimatedTestimonials";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen ">
      <div className="max-w-7xl mx-auto">
        <Header />
        <main>
          <Hero />
          <About />
          <WhyChooseUsSection />
          <OurServices />
          <OurProcess />
          <Portfolio />
          <AnimatedTestimonial />
          <Contact />
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default Index;
