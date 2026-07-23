import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Wrench, Sparkles } from "lucide-react";
import axios from "axios";

const MyApps = () => {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    const getMyApps = async () => {
      try {
        const { data } = await axios.get(
          "https://myshowcase-backend-muy8.onrender.com/api/v1/softwareapplication/getall",
          { withCredentials: true },
        );
        setApps(data.softwareApplications);
      } catch (error) {
        console.error("Error fetching software applications:", error);
      }
    };
    getMyApps();
  }, []);

  return (
    <div className="w-full max-w-6xl mx-auto py-12 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-[350px] bg-cyan-500/5 blur-[140px] rounded-full pointer-events-none" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-4 backdrop-blur-md">
          <Wrench size={14} />
          <span>Software & Tools</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3">
          My{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            Tools
          </span>
        </h2>

        <p className="text-gray-400 text-sm sm:text-base font-light">
          Software, platforms, and utilities I use in my daily development
          workflow.
        </p>
      </motion.div>

      {/* Apps */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
        {apps &&
          apps.map((element, index) => {
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.98 }}
                key={element._id}
                className="group relative bg-white/[0.02] hover:bg-white/[0.05] backdrop-blur-xl border border-white/10 hover:border-cyan-500/40 p-6 rounded-[2rem] shadow-xl flex flex-col justify-center items-center gap-4 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[2rem] pointer-events-none" />

                <div className="relative z-10 w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center p-2 rounded-2xl bg-white/5 border border-white/5 group-hover:border-white/20 transition-colors">
                  <img
                    src={element.svg && element.svg.url}
                    alt={element.name || "tool"}
                    className="w-full h-full object-contain filter drop-shadow-md group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* App Name */}
                <p className="relative z-10 text-gray-300 group-hover:text-white text-sm sm:text-base font-semibold text-center tracking-wide transition-colors">
                  {element.name}
                </p>
              </motion.div>
            );
          })}
      </div>
    </div>
  );
};

export default MyApps;
