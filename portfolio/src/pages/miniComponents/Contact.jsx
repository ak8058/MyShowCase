import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, Loader2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import axios from "axios";
import { toast } from "react-toastify";

const Contact = () => {
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleMessage = async (e) => {
    e.preventDefault();
    setLoading(true);
    await axios
      .post(
        "https://myshowcase-backend-muy8.onrender.com/api/v1/message/send",
        { senderName, subject, message },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        },
      )
      .then((res) => {
        toast.success(res.data.message);
        setSenderName("");
        setSubject("");
        setMessage("");
        setLoading(false);
      })
      .catch((error) => {
        toast.error(error.response?.data?.message || "Something went wrong!");
        setLoading(false);
      });
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-[400px] bg-emerald-500/5 blur-[150px] rounded-full pointer-events-none" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-4 backdrop-blur-md">
          <Mail size={14} />
          <span>Get in touch</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3">
          Contact{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            Me
          </span>
        </h2>

        <p className="text-gray-400 text-sm sm:text-base font-light">
          Have a project in mind or want to collaborate? Send me a message!
        </p>
      </motion.div>

      {/*  Form Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative bg-white/[0.02] backdrop-blur-xl border border-white/10 p-6 sm:p-10 rounded-[2.5rem] shadow-2xl"
      >
        <form onSubmit={handleMessage} className="flex flex-col gap-6">
          {/* Sender Name */}
          <div className="flex flex-col gap-2">
            <Label className="text-xs font-bold text-gray-300 uppercase tracking-wider ml-1">
              Your Name
            </Label>
            <Input
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="e.g. John Doe"
              required
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-600 rounded-2xl py-6 px-4 focus:border-emerald-500/50 focus:ring-emerald-500/20 transition-all text-sm"
            />
          </div>

          {/* Subject */}
          <div className="flex flex-col gap-2">
            <Label className="text-xs font-bold text-gray-300 uppercase tracking-wider ml-1">
              Subject
            </Label>
            <Input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. MERN Stack Project Collaboration"
              required
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-600 rounded-2xl py-6 px-4 focus:border-emerald-500/50 focus:ring-emerald-500/20 transition-all text-sm"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2">
            <Label className="text-xs font-bold text-gray-300 uppercase tracking-wider ml-1">
              Message
            </Label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              rows={5}
              required
              className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-600 rounded-2xl p-4 focus:outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all text-sm resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end mt-4">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto"
            >
              <Button
                type="submit"
                disabled={loading}
                className="w-full sm:w-56 h-14 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-black font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin text-black" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={18} />
                  </>
                )}
              </Button>
            </motion.div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Contact;
