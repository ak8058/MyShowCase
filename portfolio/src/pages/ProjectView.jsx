import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Layers,
  Cpu,
  CheckCircle2,
  Globe,
} from "lucide-react";
import { toast } from "react-toastify";
import axios from "axios";
import { Button } from "@/components/ui/button";

const ProjectView = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [stack, setStack] = useState("");
  const [gitRepoLink, setGitRepoLink] = useState("");
  const [deployed, setDeployed] = useState("");
  const [projectLink, setProjectLink] = useState("");
  const [projectBanner, setProjectBanner] = useState("");
  const [projectBannerPreview, setProjectBannerPreview] = useState("");
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  useEffect(() => {
    const getProject = async () => {
      await axios
        .get(
          `https://myshowcase-backend-muy8.onrender.com/api/v1/project/get/${id}`,
          {
            withCredentials: true,
          },
        )
        .then((res) => {
          setTitle(res.data.project.title);
          setDescription(res.data.project.description);
          setStack(res.data.project.stack);
          setDeployed(res.data.project.deployed);
          setTechnologies(res.data.project.technologies);
          setGitRepoLink(res.data.project.gitRepoLink);
          setProjectLink(res.data.project.projectLink);
          setProjectBanner(
            res.data.project.projectBanner &&
              res.data.project.projectBanner.url,
          );
          setProjectBannerPreview(
            res.data.project.projectBanner &&
              res.data.project.projectBanner.url,
          );
        })
        .catch((error) => {
          toast.error(
            error.response?.data?.message || "Failed to fetch project details",
          );
        });
    };
    getProject();
  }, [id]);

  const descriptionList = description ? description.split(". ") : [];
  const technologiesList = technologies ? technologies.split(", ") : [];

  const navigateTo = useNavigate();
  const handleReturnToPortfolio = () => {
    navigateTo("/#projects");
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans py-12 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-cyan-500/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="w-full max-w-4xl mx-auto relative z-10">
        <div className="flex justify-between items-center mb-8">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={handleReturnToPortfolio}
              className="rounded-2xl bg-white/5 hover:bg-white/10 border border-white/20 text-white font-semibold backdrop-blur-md px-5 py-5 flex items-center gap-2 transition-all shadow-lg"
            >
              <ArrowLeft size={18} className="text-cyan-400" />
              <span>Back to Portfolio</span>
            </Button>
          </motion.div>
        </div>

        {/* Main Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/[0.02] backdrop-blur-xl border border-white/10 p-6 sm:p-10 rounded-[2.5rem] shadow-2xl space-y-10 relative overflow-hidden"
        >
          {/* Project Title */}
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
              {title || "Loading Project..."}
            </h1>
            <div className="flex flex-wrap items-center gap-3 mt-3">
              {stack && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                  <Layers size={14} />
                  <span>{stack}</span>
                </span>
              )}
              {deployed && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
                  <Globe size={14} />
                  <span>Status: {deployed}</span>
                </span>
              )}
            </div>
          </div>

          {/* Project Banner Image */}
          <div className="w-full h-[280px] sm:h-[420px] rounded-[2rem] overflow-hidden bg-black/40 border border-white/10 relative shadow-xl">
            <img
              src={
                projectBannerPreview
                  ? projectBannerPreview
                  : "/avatarHolder.jpg"
              }
              alt="projectBanner"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Description Section */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>Overview & Features</span>
            </h2>
            <ul className="space-y-2 text-gray-300 text-sm sm:text-base font-light pl-2">
              {descriptionList.map(
                (item, index) =>
                  item.trim() && (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2
                        size={18}
                        className="text-emerald-400 mt-1 shrink-0"
                      />
                      <span>{item.endsWith(".") ? item : `${item}.`}</span>
                    </li>
                  ),
              )}
            </ul>
          </div>

          {/* Technologies Used Grid */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Cpu size={18} className="text-cyan-400" />
              <span>Technologies Used</span>
            </h2>
            <div className="flex flex-wrap gap-2 pt-1">
              {technologiesList.map(
                (item, index) =>
                  item.trim() && (
                    <span
                      key={index}
                      className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-200 text-xs sm:text-sm font-medium backdrop-blur-md"
                    >
                      {item}
                    </span>
                  ),
              )}
            </div>
          </div>

          {/* Action Links (GitHub & Live Demo) */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center gap-4">
            {gitRepoLink && (
              <Link
                to={gitRepoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button className="w-full sm:w-auto rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-6 py-6 flex items-center justify-center gap-2 transition-all hover:scale-105">
                  <Github size={18} />
                  <span>View Source Code</span>
                </Button>
              </Link>
            )}

            {projectLink && (
              <Link
                to={projectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button className="w-full sm:w-auto rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-black font-bold px-6 py-6 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all hover:scale-105">
                  <ExternalLink size={18} />
                  <span>Live Demo</span>
                </Button>
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectView;
