import axios from "axios";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const Timeline = () => {
  const [timeline, setTimeline] = useState([]);

  useEffect(() => {
    const getMyTimeline = async () => {
      try {
        const { data } = await axios.get(
          "https://myshowcase-backend-muy8.onrender.com/api/v1/timeline/getall",
          { withCredentials: true },
        );
        setTimeline(data.timelines);
      } catch (error) {
        console.error("Error fetching timeline:", error);
      }
    };
    getMyTimeline();
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto py-12 px-4 sm:px-6 relative">
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[80%] h-[300px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-[2rem] sm:text-[2.5rem] md:text-[3rem] font-extrabold tracking-tight text-white mb-2">
          My{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            Experience
          </span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          A journey of my professional career and achievements.
        </p>
      </motion.div>

      {/* Timeline Container */}
      <div className="relative">
        <div className="absolute left-[19px] sm:left-[27px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-emerald-500/50 via-cyan-500/30 to-transparent" />

        <div className="space-y-12">
          {timeline &&
            timeline.map((element, index) => {
              return (
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-14 sm:pl-20 group"
                  key={element._id}
                >
                  <div className="absolute left-0 sm:left-[8px] top-1 flex items-center justify-center w-10 h-10 rounded-full bg-black border border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.3)] group-hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] group-hover:scale-110 transition-all duration-300 z-10">
                    <Briefcase size={16} className="text-emerald-400" />
                  </div>

                  <div className="bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-md border border-white/10 p-6 sm:p-8 rounded-[2rem] shadow-xl transition-all duration-300 group-hover:-translate-y-1 group-hover:border-white/20 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <div className="relative z-10">
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-wide">
                        {element.title}
                      </h3>

                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-300 text-xs sm:text-sm font-medium mb-5">
                        <Calendar size={14} />
                        <span>
                          {element.timeline.from} —{" "}
                          {element.timeline.to
                            ? element.timeline.to
                            : "Present"}
                        </span>
                      </div>

                      <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light">
                        {element.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
        </div>
      </div>
    </div>
  );
};

export default Timeline;
