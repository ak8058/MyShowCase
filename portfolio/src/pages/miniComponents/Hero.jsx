import {
  ExternalLink,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  Volume2,
  VolumeX,
  Play,
} from "lucide-react";
import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";
import { Button } from "@/components/ui/button";
import axios from "axios";

const Hero = () => {
  const [user, setUser] = useState({});
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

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

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="relative w-full h-[85vh] min-h-[600px] rounded-[2rem] overflow-hidden shadow-2xl mb-12 group">
      {/* 1. BACKGROUND VIDEO */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-top md:object-[center_25%] scale-105 group-hover:scale-100 transition-transform duration-[3s] ease-out"
        src="./intro.mp4"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/90"></div>

      <button
        onClick={toggleMute}
        className="absolute top-6 right-6 z-20 flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full transition-all"
      >
        {isMuted ? (
          <>
            <VolumeX size={18} />
            <span className="text-xs font-semibold tracking-wider">
              UNMUTE INTRO
            </span>
          </>
        ) : (
          <>
            <Volume2 size={18} className="animate-pulse text-green-400" />
            <span className="text-xs font-semibold tracking-wider text-green-400">
              PLAYING AUDIO
            </span>
          </>
        )}
      </button>

      {/* 4. MAIN CONTENT */}
      <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-10 flex flex-col justify-end h-full">
        <div className="w-fit flex items-center gap-2 mb-4 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full">
          <span className="bg-green-500 rounded-full h-2.5 w-2.5 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>
          <p className="text-white text-xs font-medium uppercase tracking-widest">
            Available for work
          </p>
        </div>

        {/* Name & Title */}
        <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-2 drop-shadow-lg">
          Hey, I'm Er. Anil Kumar
        </h1>

        <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 text-2xl sm:text-3xl md:text-4xl font-bold tracking-[5px] uppercase mb-6 drop-shadow-md">
          <Typewriter
            words={["FULLSTACK DEVELOPER", "NEXT JS EXPERT", "FREELANCER"]}
            loop={0}
            cursor
            cursorStyle="_"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={2000}
          />
        </h2>

        {/* About */}
        <p className="text-gray-300 text-sm md:text-lg max-w-2xl leading-relaxed mb-8 backdrop-blur-sm">
          {user.aboutMe ||
            "Loading impressive details about my engineering journey..."}
        </p>

        {/* Action Buttons*/}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="flex gap-4">
            {user.githubURL && (
              <Link to={user.githubURL} target="_blank">
                <Button className="bg-white text-black hover:bg-gray-200 rounded-full px-6 py-6 font-semibold flex items-center gap-2 transition-transform hover:scale-105">
                  <Github size={20} />
                  <span>GitHub</span>
                </Button>
              </Link>
            )}

            {user.resume?.url && (
              <a
                href={user.resume.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md rounded-full px-6 py-6 font-semibold flex items-center gap-2 transition-all hover:scale-105">
                  <ExternalLink size={20} />
                  <span>View Resume</span>
                </Button>
              </a>
            )}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full">
            {user.youtubeURL && (
              <Link
                to={user.youtubeURL}
                className="text-gray-300 hover:text-red-500 hover:scale-110 transition-all"
              >
                <Youtube size={22} />
              </Link>
            )}
            {user.instagramURL && (
              <Link
                to={user.instagramURL}
                target="_blank"
                className="text-gray-300 hover:text-pink-500 hover:scale-110 transition-all"
              >
                <Instagram size={22} />
              </Link>
            )}
            {user.facebookURL && (
              <Link
                to={user.facebookURL}
                target="_blank"
                className="text-gray-300 hover:text-blue-500 hover:scale-110 transition-all"
              >
                <Facebook size={22} />
              </Link>
            )}
            {user.linkedInURL && (
              <Link
                to={user.linkedInURL}
                target="_blank"
                className="text-gray-300 hover:text-sky-400 hover:scale-110 transition-all"
              >
                <Linkedin size={22} />
              </Link>
            )}
            {user.twitterURL && (
              <Link
                to={user.twitterURL}
                target="_blank"
                className="text-gray-300 hover:text-blue-400 hover:scale-110 transition-all"
              >
                <Twitter size={22} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
