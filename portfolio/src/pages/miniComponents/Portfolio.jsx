import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { FolderGit2, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import axios from "axios";

const Portfolio = () => {
  const [viewAll, setViewAll] = useState(false);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    if (window.location.hash === "#projects") {
      const element = document.getElementById("projects");
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 150);
      }
    }
  }, []);

  useEffect(() => {
    const getMyProjects = async () => {
      try {
        const { data } = await axios.get(
          "https://myshowcase-backend-muy8.onrender.com/api/v1/project/getall",
          { withCredentials: true },
        );
        setProjects(data.projects);
      } catch (error) {
        console.error("Error fetching projects:", error);
      }
    };
    getMyProjects();
  }, []);

  const displayedProjects = viewAll ? projects : projects.slice(0, 9);

  return (
    <div
      id="projects"
      className="relative w-full py-12 lg:py-20 overflow-hidden"
    >
      {/* MOBILE/TABLET HEADING: Center aligned */}
      <div className="flex lg:hidden items-center justify-center gap-3 mb-10 w-full px-4">
        <div className="h-[2px] w-12 bg-gradient-to-r from-transparent to-[#1a1443]"></div>
        <span className="bg-[#1a1443] text-white px-5 py-2 text-sm font-semibold tracking-wider rounded-md shadow-md uppercase">
          PROJECTS
        </span>
        <div className="h-[2px] w-12 bg-gradient-to-l from-transparent to-[#1a1443]"></div>
      </div>

      {/* DESKTOP RIGHT SIDE VERTICAL TEXT */}
      <div className="hidden lg:flex flex-col items-center absolute top-1/2 -translate-y-1/2 -right-8 xl:-right-12 z-20">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-base font-semibold tracking-wider rounded-md mb-12 shadow-lg">
          PROJECTS
        </span>
        <span className="h-32 w-[2px] bg-[#1a1443]"></span>
      </div>

      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[400px] bg-cyan-500/5 blur-[150px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16 px-4"
      >
        <p className="text-gray-400 text-sm sm:text-base font-light">
          A showcase of full-stack applications and digital solutions I've
          built.
        </p>
      </motion.div>

      <div className="px-4 sm:px-6 max-w-7xl mx-auto">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {displayedProjects &&
              displayedProjects.map((element, index) => {
                return (
                  <motion.div
                    key={element._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={{ y: -6 }}
                    className="group relative bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-cyan-500/40 rounded-[2rem] overflow-hidden shadow-xl transition-all duration-300 flex flex-col"
                  >
                    <Link
                      to={`/project/${element._id}`}
                      className="block relative w-full h-56 sm:h-64 overflow-hidden bg-black/40"
                    >
                      {/* Project Banner Image */}
                      <img
                        src={element.projectBanner && element.projectBanner.url}
                        alt={element.title || "Project Banner"}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                      {/* Hover Icon  */}
                      <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                        <ExternalLink size={18} className="text-cyan-400" />
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                          {element.title}
                        </h3>
                        {element.category && (
                          <p className="text-xs text-gray-400 uppercase tracking-widest mt-1 font-medium">
                            {element.category}
                          </p>
                        )}
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
          </AnimatePresence>
        </motion.div>

        {projects && projects.length > 9 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full text-center mt-12"
          >
            <Button
              onClick={() => setViewAll(!viewAll)}
              className="rounded-2xl px-8 py-6 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-semibold backdrop-blur-md transition-all duration-300 hover:scale-105 shadow-lg group inline-flex items-center gap-2 cursor-pointer"
            >
              <span>
                {viewAll ? "Show Less Projects" : "Explore All Projects"}
              </span>
              {viewAll ? (
                <ChevronUp size={18} className="text-cyan-400" />
              ) : (
                <ChevronDown size={18} className="text-cyan-400" />
              )}
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
