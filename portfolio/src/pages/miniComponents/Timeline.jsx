import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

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
    <div id="timeline" className="relative w-full py-12 lg:py-20">
      {/* MOBILE/TABLET HEADING: Center aligned */}
      <div className="flex lg:hidden items-center justify-center gap-3 mb-10 w-full">
        <div className="h-[2px] w-12 bg-gradient-to-r from-transparent to-[#1a1443]"></div>
        <span className="bg-[#1a1443] text-white px-5 py-2 text-sm font-semibold tracking-wider rounded-md shadow-md uppercase">
          EXPERIENCES
        </span>
        <div className="h-[2px] w-12 bg-gradient-to-l from-transparent to-[#1a1443]"></div>
      </div>

      {/* DESKTOP RIGHT SIDE VERTICAL TEXT */}
      <div className="hidden lg:flex flex-col items-center absolute top-1/2 -translate-y-1/2 -right-8 xl:-right-12 z-20">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-base font-semibold tracking-wider rounded-md mb-12 shadow-lg">
          EXPERIENCES
        </span>
        <span className="h-32 w-[2px] bg-[#1a1443]"></span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 flex justify-center items-center order-2 lg:order-1"
        >
          <div className="w-full max-w-lg lg:max-w-xl p-6 bg-white/[0.02] backdrop-blur-md border border-white/10 rounded-3xl shadow-2xl flex justify-center items-center group">
            <img
              src="/source.gif"
              alt="Experience Animation"
              className="w-full h-[320px] sm:h-[380px] lg:h-[420px] object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-4 max-w-2xl mx-auto lg:mx-0 w-full"
        >
          {timeline && timeline.length > 0 ? (
            timeline.map((element, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                key={element._id}
                className="bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-md border border-white/10 p-4 sm:p-5 rounded-xl shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-emerald-500/5 via-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10">
                  {/* Duration Badge */}
                  <div className="flex items-center gap-1.5 text-xs text-[#16f2b3] font-medium mb-1.5">
                    <Calendar size={13} />
                    <span>
                      {element.timeline.from} —{" "}
                      {element.timeline.to ? element.timeline.to : "Present"}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="text-base sm:text-lg font-bold text-white mb-1 uppercase tracking-wide group-hover:text-emerald-400 transition-colors">
                    {element.title}
                  </h4>

                  {/* Description */}
                  <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
                    {element.description}
                  </p>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-10 text-gray-400 text-sm">
              Loading experiences...
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Timeline;
