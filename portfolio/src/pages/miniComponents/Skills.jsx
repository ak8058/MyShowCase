import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const getMySkills = async () => {
      try {
        const { data } = await axios.get(
          "https://myshowcase-backend-muy8.onrender.com/api/v1/skill/getall",
          { withCredentials: true },
        );
        setSkills(data.skills);
      } catch (error) {
        console.error("Error fetching skills:", error);
      }
    };
    getMySkills();
  }, []);

  const extendedSkills =
    skills.length > 0 && skills.length < 8
      ? [...skills, ...skills, ...skills, ...skills]
      : [...skills, ...skills];

  return (
    <div id="skills" className="relative w-full py-12 lg:py-20">
      {/* MOBILE/TABLET HEADING: Center aligned */}
      <div className="flex lg:hidden items-center justify-center gap-3 mb-10 w-full px-4">
        <div className="h-[2px] w-12 bg-gradient-to-r from-transparent to-[#1a1443]"></div>
        <span className="bg-[#1a1443] text-white px-5 py-2 text-sm font-semibold tracking-wider rounded-md shadow-md uppercase">
          SKILLS
        </span>
        <div className="h-[2px] w-12 bg-gradient-to-l from-transparent to-[#1a1443]"></div>
      </div>

      {/* DESKTOP RIGHT SIDE VERTICAL TEXT */}
      <div className="hidden lg:flex flex-col items-center absolute top-1/2 -translate-y-1/2 -right-8 xl:-right-12 z-20">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-base font-semibold tracking-wider rounded-md mb-12 shadow-lg">
          SKILLS
        </span>
        <span className="h-32 w-[2px] bg-[#1a1443]"></span>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-[350px] bg-emerald-500/5 blur-[140px] rounded-full pointer-events-none" />

      <div
        className="w-full overflow-hidden relative py-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          className="flex gap-6 w-max"
          animate={{
            x: isPaused ? undefined : ["0%", "-50%"],
          }}
          initial={{ x: "0%" }}
          transition={{
            ease: "linear",
            duration: 25,
            repeat: isPaused ? 0 : Infinity,
            repeatType: "loop",
          }}
        >
          {extendedSkills && extendedSkills.length > 0 ? (
            extendedSkills.map((element, index) => (
              <div
                key={`${element._id}-${index}`}
                className="group relative bg-white/[0.02] hover:bg-white/[0.05] backdrop-blur-xl border border-white/10 hover:border-emerald-500/40 p-6 rounded-[2rem] shadow-xl flex flex-col justify-center items-center gap-4 transition-all duration-300 w-36 sm:w-44 shrink-0 hover:-translate-y-1 cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[2rem] pointer-events-none" />

                <div className="relative z-10 w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center p-2 rounded-2xl bg-white/5 border border-white/5 group-hover:border-white/25 transition-colors">
                  <img
                    src={element.svg && element.svg.url}
                    alt={element.title || "skill"}
                    className="w-full h-full object-contain filter drop-shadow-md group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <p className="relative z-10 text-gray-300 group-hover:text-white text-sm sm:text-base font-semibold text-center tracking-wide transition-colors truncate w-full">
                  {element.title}
                </p>
              </div>
            ))
          ) : (
            <div className="text-center py-10 text-gray-400 text-sm w-full">
              Loading skills...
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;
