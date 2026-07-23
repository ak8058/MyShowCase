import React from "react";
import { motion } from "framer-motion";
import { Code2, Sparkles, Terminal } from "lucide-react";

const About = () => {
  return (
    <div className="w-full max-w-6xl mx-auto py-12 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[350px] bg-cyan-500/5 blur-[140px] rounded-full pointer-events-none" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-4 backdrop-blur-md">
          <Sparkles size={14} />
          <span>Get to know me</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3">
          About{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            Me
          </span>
        </h2>

        <p className="text-gray-400 text-sm sm:text-base font-light">
          Allow me to introduce myself and share my journey.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-5 flex justify-center"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-[2.5rem] blur-xl opacity-25 group-hover:opacity-50 transition duration-500"></div>

            {/* Photo Card */}
            <div className="relative bg-white/[0.03] backdrop-blur-xl border border-white/10 p-4 sm:p-6 rounded-[2rem] shadow-2xl rotate-1 group-hover:rotate-0 transition-transform duration-500">
              <div className="w-full h-[280px] sm:h-[350px] md:h-[380px] rounded-[1.5rem] overflow-hidden bg-black/40 border border-white/5 relative">
                <img
                  src="/me.jpg"
                  alt="Er. Anil Kumar"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-xl flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <Terminal size={16} />
                  </div>
                  <div>
                    <p className="text-white text-xs font-bold">
                      Full Stack Dev
                    </p>
                    <p className="text-gray-400 text-[10px]">MERN & Next.js</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Bio & Glass Details */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-7 flex flex-col gap-6"
        >
          <div className="bg-white/[0.02] backdrop-blur-md border border-white/10 p-6 sm:p-8 rounded-[2rem] shadow-xl relative">
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 blur-3xl pointer-events-none" />

            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Code2 className="text-emerald-400" size={22} />
              <span>Building digital experiences that matter.</span>
            </h3>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light mb-5">
              Hi, I'm{" "}
              <strong className="text-white font-semibold">Anil Kumar</strong>,
              a passionate{" "}
              <strong className="text-emerald-400 font-medium">
                MERN Stack Developer
              </strong>
              . I specialize in turning complex ideas into high-performance,
              real-world solutions using{" "}
              <span className="text-cyan-300 font-medium">
                MongoDB, Express.js, React.js, and Node.js
              </span>
              , along with modern tools like{" "}
              <span className="text-cyan-300 font-medium">
                Next.js and Tailwind CSS
              </span>
              .
            </p>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light">
              From building secure authentication systems and admin dashboards
              to complex ride-booking platforms and dynamic portfolios, my focus
              is always on clean architecture and scalable code.
            </p>
          </div>

          <div className="bg-white/[0.02] backdrop-blur-md border border-white/10 p-5 rounded-2xl flex items-center gap-4">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shrink-0 shadow-[0_0_12px_rgba(16,185,129,0.8)]" />
            <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
              Dedicated to writing robust code, optimizing UI/UX performance,
              and delivering projects seamlessly on time.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
