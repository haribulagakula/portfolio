import { HERO_CONTENT } from "../constants";
import profilePic from "../assets/photo.jpg";
import { motion } from "framer-motion";

const container = (delay) => ({
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, delay: delay },
  },
});

const Hero = () => {
  return (
    <div className="border-b border-neutral-900 pb-12 lg:mb-35">
      <div className="flex flex-wrap items-center">
        {/* Left Column: Text & Action Buttons */}
        <div className="w-full lg:w-1/2">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.h1
              variants={container(0)}
              initial="hidden"
              animate="visible"
              className="pb-4 text-4xl font-thin tracking-tight lg:mt-8 lg:text-6xl text-white"
            >
              SRIHARI BULAGAKULA
            </motion.h1>

            <motion.span
              variants={container(0.4)}
              initial="hidden"
              animate="visible"
              className="bg-gradient-to-r from-cyan-300 via-slate-300 to-purple-400 bg-clip-text text-2xl lg:text-3xl font-medium tracking-tight text-transparent"
            >
              Assistant Vice President & Senior ECM/BPM Engineer — IBM FileNet, ICN & Enterprise Automation
            </motion.span>

            <motion.p
              variants={container(0.7)}
              initial="hidden"
              animate="visible"
              className="my-2 max-w-xl py-6 font-light tracking-tight text-neutral-300 leading-relaxed"
            >
              {HERO_CONTENT}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={container(1)}
              initial="hidden"
              animate="visible"
              className="mb-10 lg:mb-4 flex flex-wrap justify-center lg:justify-start items-center gap-4"
            >
              <a
                href="#visitor-log"
                className="rounded-lg bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-400/40 px-5 py-2.5 text-sm font-medium text-cyan-200 shadow-lg shadow-cyan-500/10 transition hover:border-cyan-300 hover:bg-cyan-500/30"
              >
                Sign Visitor Log
              </a>
              <a
                href="/Srihari_Bulagakula_Resume.pdf"
                download
                className="rounded-lg border border-neutral-700 bg-neutral-900/80 px-5 py-2.5 text-sm font-medium text-neutral-200 transition hover:border-neutral-500 hover:text-white"
              >
                Download Resume (PDF)
              </a>
            </motion.div>
          </div>
        </div>

        {/* Right Column: Glowing Photo Frame + Floating Badges */}
        <div className="w-full lg:w-1/2 lg:p-8 mt-6 lg:mt-0">
          <div className="relative flex justify-center items-center">
            {/* Ambient Gradient Aura */}
            <div className="absolute -inset-2 max-w-sm mx-auto rounded-3xl bg-gradient-to-tr from-cyan-500/30 via-purple-500/20 to-pink-500/30 blur-2xl" />

            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.8 }}
              className="relative"
            >
              <img
                className="relative rounded-2xl w-72 sm:w-80 lg:w-96 object-cover border border-cyan-500/30 shadow-2xl"
                src={profilePic}
                alt="Srihari Bulagakula"
              />

              {/* Bottom-Left Floating Experience Card */}
              <div className="absolute -bottom-4 -left-3 sm:-left-6 rounded-xl border border-neutral-700/80 bg-slate-900/90 px-4 py-2.5 backdrop-blur-md shadow-xl">
                <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                  Enterprise Track Record
                </p>
                <p className="text-xs sm:text-sm font-bold text-cyan-300">
                  11+ Years • IBM ECM &amp; BPM
                </p>
              </div>

              {/* Top-Right Floating Current Role Card */}
              <div className="hidden sm:flex items-center gap-2 absolute -top-4 -right-6 rounded-xl border border-cyan-500/30 bg-slate-900/90 px-3.5 py-2 backdrop-blur-md shadow-xl">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-medium text-neutral-200">
                  AVP / SWE-II @ Truist
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
