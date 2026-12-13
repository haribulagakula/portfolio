import aboutImg from "../assets/image_9b5051e3.jpg";
import { ABOUT_TEXT } from "../constants";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div id="about" className="border-b border-neutral-900 pb-16">
      <h2 className="my-20 text-center text-4xl">
        About <span className="text-neutral-500">Me</span>
      </h2>

      <div className="flex flex-wrap items-center">
        {/* Left Column: Upgraded Photo Frame */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.6 }}
          className="w-full lg:w-1/2 lg:p-8"
        >
          <div className="relative flex items-center justify-center">
            {/* Subtle Ambient Glow */}
            <div className="absolute -inset-2 max-w-sm mx-auto rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-purple-500/15 to-pink-500/20 blur-2xl" />
            <img
              className="relative rounded-2xl w-80 sm:w-96 object-cover border border-cyan-500/30 shadow-2xl"
              src={aboutImg}
              alt="Srihari Bulagakula with family"
            />
          </div>
        </motion.div>

        {/* Right Column: Two-Paragraph Bio */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.6 }}
          className="w-full lg:w-1/2"
        >
          <div className="flex justify-center lg:justify-start">
            <p className="my-2 max-w-xl py-6 font-light tracking-tight text-neutral-300 leading-relaxed whitespace-pre-line">
              {ABOUT_TEXT}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
