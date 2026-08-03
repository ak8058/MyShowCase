import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";
import axios from "axios";
import {
  Github,
  Linkedin,
  Facebook,
  Twitter,
  Youtube,
  Instagram,
  Download,
  Contact,
} from "lucide-react";

const Hero = () => {
  const [user, setUser] = useState({});

  useEffect(() => {
    const getMyProfile = async () => {
      try {
        const { data } = await axios.get(
          "https://myshowcase-backend-muy8.onrender.com/api/v1/user/portfolio/me",
          { withCredentials: true },
        );
        setUser(data.user);
      } catch (error) {
        console.error("Failed to fetch profile", error);
      }
    };
    getMyProfile();
  }, []);

  return (
    <section className="relative flex flex-col items-center justify-between pt-2 pb-8 lg:pt-6 lg:pb-12 bg-[#050505] rounded-3xl overflow-hidden shadow-2xl border border-white/10 px-4 sm:px-8">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[50%] bg-pink-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="grid grid-cols-1 items-center lg:grid-cols-2 lg:gap-12 gap-y-12 relative z-10 w-full py-10">
        {/* LEFT SIDE: Text & Buttons */}
        <div className="order-2 lg:order-1 flex flex-col items-start justify-center">
          <h1 className="text-3xl font-bold leading-10 text-white md:font-extrabold lg:text-[2.6rem] lg:leading-[3.5rem]">
            Hello, <br />
            This is <span className="text-pink-500">Er. Anil Kumar</span>
            <br />
            {`I'm a Professional `}
            <span className="text-[#16f2b3] inline-block whitespace-nowrap">
              <span className="inline sm:hidden">Software Engineer</span>

              <span className="hidden sm:inline">
                <Typewriter
                  words={["Fullstack Dev", "Next.js Expert", "Freelancer"]}
                  loop={0}
                  cursor
                  cursorStyle="_"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={2000}
                />
              </span>
            </span>
          </h1>

          <div className="my-12 flex items-center gap-5">
            {user.githubURL && (
              <a
                href={user.githubURL}
                target="_blank"
                rel="noreferrer"
                className="transition-all text-pink-500 hover:scale-125 duration-300"
              >
                <Github size={30} />
              </a>
            )}
            {user.linkedInURL && (
              <a
                href={user.linkedInURL}
                target="_blank"
                rel="noreferrer"
                className="transition-all text-pink-500 hover:scale-125 duration-300"
              >
                <Linkedin size={30} />
              </a>
            )}
            {user.youtubeURL && (
              <a
                href={user.youtubeURL}
                target="_blank"
                rel="noreferrer"
                className="transition-all text-pink-500 hover:scale-125 duration-300"
              >
                <Youtube size={30} />
              </a>
            )}
            {user.instagramURL && (
              <a
                href={user.instagramURL}
                target="_blank"
                rel="noreferrer"
                className="transition-all text-pink-500 hover:scale-125 duration-300"
              >
                <Instagram size={30} />
              </a>
            )}
            {user.facebookURL && (
              <a
                href={user.facebookURL}
                target="_blank"
                rel="noreferrer"
                className="transition-all text-pink-500 hover:scale-125 duration-300"
              >
                <Facebook size={30} />
              </a>
            )}
            {user.twitterURL && (
              <a
                href={user.twitterURL}
                target="_blank"
                rel="noreferrer"
                className="transition-all text-pink-500 hover:scale-125 duration-300"
              >
                <Twitter size={30} />
              </a>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="bg-gradient-to-r to-pink-500 from-violet-600 p-[1px] rounded-full transition-all duration-300 hover:from-pink-500 hover:to-violet-600"
            >
              <button className="px-5 text-xs md:px-8 py-3 md:py-4 bg-[#0d1224] rounded-full border-none text-center md:text-sm font-medium uppercase tracking-wider text-[#ffff] transition-all duration-200 ease-out md:font-semibold flex items-center gap-2 hover:gap-4">
                <span>Contact me</span>
                <Contact size={18} />
              </button>
            </a>

            {user.resume?.url && (
              <a
                href={user.resume.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:gap-4 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 md:px-8 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white transition-all duration-200 ease-out md:font-semibold"
              >
                <span>Get Resume</span>
                <Download size={18} />
              </a>
            )}
          </div>
        </div>

        {/* RIGHT SIDE: Code Editor Visual */}
        <div className="order-1 lg:order-2 from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37] shadow-2xl">
          <div className="flex flex-row">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
            <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
          </div>
          <div className="px-4 lg:px-8 py-5">
            <div className="flex flex-row space-x-2">
              <div className="h-3 w-3 rounded-full bg-red-400"></div>
              <div className="h-3 w-3 rounded-full bg-orange-400"></div>
              <div className="h-3 w-3 rounded-full bg-green-400"></div>
            </div>
          </div>
          <div className="overflow-hidden border-t-[2px] border-indigo-900 px-4 lg:px-8 py-4 lg:py-8">
            <code className="font-mono text-xs md:text-sm lg:text-base">
              <div className="blink">
                <span className="mr-2 text-pink-500">const</span>
                <span className="mr-2 text-white">developer</span>
                <span className="mr-2 text-pink-500">=</span>
                <span className="text-gray-400">{"{"}</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">name:</span>
                <span className="text-gray-400">{`'`}</span>
                <span className="text-amber-300">Er. Anil Kumar</span>
                <span className="text-gray-400">{`',`}</span>
              </div>
              <div className="ml-4 lg:ml-8 mr-2 flex flex-wrap">
                <span className="text-white mr-2">skills:</span>
                <span className="text-gray-400">{`['`}</span>
                <span className="text-amber-300">React</span>
                <span className="text-gray-400">{"', '"}</span>
                <span className="text-amber-300">Next.js</span>
                <span className="text-gray-400">{"', '"}</span>
                <span className="text-amber-300">Tailwind</span>
                <span className="text-gray-400">{"', '"}</span>
                <span className="text-amber-300">Node.js</span>
                <span className="text-gray-400">{"', '"}</span>
                <span className="text-amber-300">MongoDB</span>
                <span className="text-gray-400">{`']`}</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">
                  hardWorker:
                </span>
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">
                  quickLearner:
                </span>
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">
                  problemSolver:
                </span>
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-green-400">
                  hireable:
                </span>
                <span className="text-orange-400">function</span>
                <span className="text-gray-400">{"() {"}</span>
              </div>
              <div>
                <span className="ml-8 lg:ml-16 mr-2 text-orange-400">
                  return
                </span>
                <span className="text-gray-400">{`(`}</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-cyan-400">this.</span>
                <span className="mr-2 text-white">hardWorker</span>
                <span className="text-amber-300">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-cyan-400">this.</span>
                <span className="mr-2 text-white">problemSolver</span>
                <span className="text-amber-300">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-cyan-400">this.</span>
                <span className="mr-2 text-white">skills.length</span>
                <span className="mr-2 text-amber-300">&gt;=</span>
                <span className="text-orange-400">5</span>
              </div>
              <div>
                <span className="ml-8 lg:ml-16 mr-2 text-gray-400">{`);`}</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 text-gray-400">{`};`}</span>
              </div>
              <div>
                <span className="text-gray-400">{`};`}</span>
              </div>
            </code>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
