import React from "react";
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
    <article className="w-full mx-auto max-w-[1100px] px-4 sm:px-6 md:px-8 mt-10 sm:mt-16 md:mt-20 lg:mt-20 flex flex-col gap-16 sm:gap-20 md:gap-24 lg:gap-26 pb-24 overflow-hidden md:overflow-visible">
      <Hero />
      <Timeline />
      <About />
      <Skills />
      <div id="projects" className="w-full scroll-mt-10">
        <Portfolio />
      </div>
      <MyApps />
      <Contact />
    </article>
  );
};

export default Home;
