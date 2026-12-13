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
    <div className="border-b border-neutral-900 pb-8 lg:mb-35">
      <div className="flex flex-wrap items-center">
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
              variants={container(0.5)}
              initial="hidden"
              animate="visible"
              className="bg-gradient-to-r from-pink-300 via-slate-400 to-purple-500 bg-clip-text text-2xl lg:text-3xl tracking-tight text-transparent"
            >
              Senior IBM FileNet, ICN, Case Manager &amp; Business Automation Workflow (BAW) Engineer
            </motion.span>

            <motion.p
              variants={container(1)}
              initial="hidden"
              animate="visible"
              className="my-2 max-w-xl py-6 font-light tracking-tighter text-neutral-300 leading-relaxed"
            >
              {HERO_CONTENT}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={container(1.2)}
              initial="hidden"
              animate="visible"
              className="mb-8 flex flex-wrap justify-center lg:justify-start items-center gap-4"
            >
              <a
                href="#visitor-log"
                className="rounded-lg bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-cyan-500/20 border border-purple-400/40 px-5 py-2.5 text-sm font-medium text-neutral-100 transition hover:border-cyan-400 hover:text-cyan-300"
              >
                Sign Visitor Log
              </a>
              <a
                href="/Srihari_Bulagakula_Resume.pdf"
                download
                className="rounded-lg border border-neutral-700 bg-neutral-900/80 px-5 py-2.5 text-sm font-medium text-neutral-300 transition hover:border-neutral-500 hover:text-white"
              >
                Download Resume (PDF)
              </a>
            </motion.div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 lg:p-8">
          <div className="flex justify-center">
            <motion.img
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="rounded-2xl w-80 lg:w-96 shadow-2xl border border-neutral-800/80"
              src={profilePic}
              alt="Srihari Bulagakula"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
