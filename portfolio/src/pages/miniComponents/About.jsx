import React from "react";

const About = () => {
  return (
    <div id="about" className="relative w-full py-12 lg:py-16">
      <div className="flex lg:hidden items-center justify-center gap-3 mb-8 w-full">
        <div className="h-[2px] w-12 bg-gradient-to-r from-transparent to-[#1a1443]"></div>
        <span className="bg-[#1a1443] text-white px-5 py-2 text-sm font-semibold tracking-wider rounded-md shadow-md uppercase">
          ABOUT ME
        </span>
        <div className="h-[2px] w-12 bg-gradient-to-l from-transparent to-[#1a1443]"></div>
      </div>

      <div className="hidden lg:flex flex-col items-center absolute top-1/2 -translate-y-1/2 -right-8 xl:-right-12">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-base font-semibold tracking-wider rounded-md mb-12 shadow-lg">
          ABOUT ME
        </span>
        <span className="h-32 w-[2px] bg-[#1a1443]"></span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* LEFT SIDE: Text Section */}
        <div className="order-2 lg:order-1 flex flex-col justify-center pr-0 lg:pr-8">
          <p className="font-semibold mb-5 text-[#16f2b3] text-xl uppercase tracking-wide">
            WHO I AM?
          </p>

          <p className="text-gray-200 text-sm md:text-base leading-loose font-light">
            My name is Er. Anil Kumar. I am a professional and enthusiastic
            programmer in my daily life. I am a quick learner with a
            self-learning attitude. I love to learn and explore new technologies
            and am passionate about problem-solving. I love almost all the
            stacks of web application development and love to make the web more
            open to the world. My core skill is based on JavaScript and I love
            to do most of the things using JavaScript. I am available for any
            kind of job opportunity that suits my skills and interests.
          </p>
        </div>

        {/* RIGHT SIDE: Image Section */}
        <div className="flex justify-center order-1 lg:order-2">
          <div className="relative p-1 bg-gradient-to-tr from-emerald-500/40 via-cyan-500/20 to-pink-500/40 rounded-2xl shadow-2xl group">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-[280px] lg:h-[280px] xl:w-[320px] xl:h-[320px] rounded-xl overflow-hidden bg-black">
              <img
                src="/me.jpg"
                alt="Er. Anil Kumar"
                className="w-full h-full object-cover object-top rounded-xl transition-all duration-700 ease-in-out group-hover:scale-110 group-hover:rotate-3 cursor-pointer"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
