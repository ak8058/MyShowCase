import React from "react";
import Navbar from "./miniComponents/Navbar";
import Hero from "./miniComponents/Hero";
import Timeline from "./miniComponents/Timeline";
import Skills from "./miniComponents/Skills";
import MyApps from "./miniComponents/MyApps";
import About from "./miniComponents/About";
import { ThemeProvider } from "@/components/theme-provider";
import Portfolio from "./miniComponents/Portfolio";
import Contact from "./miniComponents/Contact";

const Home = () => {
  return (
    <article className="w-[80%] mx-auto pt-24 sm:pt-28 pb-24 overflow-hidden md:overflow-visible relative">
      <Navbar />

      <div className="mb-16 sm:mb-24">
        <Hero />
      </div>

      <div className="flex flex-col gap-16 sm:gap-20 md:gap-24 lg:gap-26">
        <div id="about" className="scroll-mt-24">
          <About />
        </div>

        <div id="timeline" className="scroll-mt-24">
          <Timeline />
        </div>

        <div id="skills" className="scroll-mt-24">
          <Skills />
        </div>

        <div id="projects" className="w-full scroll-mt-24">
          <Portfolio />
        </div>

        <MyApps />

        <div id="contact" className="scroll-mt-24">
          <Contact />
        </div>
      </div>
    </article>
  );
};

export default Home;
