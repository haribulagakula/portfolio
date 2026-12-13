import { EXPERIENCES } from "../constants";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <div id="experience" className="border-b border-neutral-900 pb-16">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl"
      >
        Experience
      </motion.h2>

      <div className="mx-auto max-w-5xl">
        {EXPERIENCES.map((experience, index) => (
          <div
            key={index}
            className="mb-10 flex flex-wrap lg:justify-between relative"
          >
            {/* Left Column: Year + Vertical Timeline Line */}
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className="w-full lg:w-1/4 mb-3 lg:mb-0 lg:pr-8 lg:text-right relative"
            >
              <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-950/30 px-3.5 py-1 text-xs font-medium text-cyan-300">
                {experience.year}
              </span>
            </motion.div>

            {/* Right Column: Connected Timeline Node + Role Card */}
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 60 }}
              transition={{ duration: 0.5 }}
              className="w-full lg:w-3/4 border-l-2 border-neutral-800 pl-6 pb-4 relative"
            >
              {/* Glowing Timeline Dot */}
              <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-cyan-400 bg-slate-950 shadow-[0_0_12px_rgba(34,211,238,0.6)]" />

              <div className="rounded-2xl border border-neutral-800/90 bg-neutral-900/40 p-6 backdrop-blur-sm hover:border-cyan-500/40 transition duration-300">
                <h3 className="mb-1 text-lg font-semibold text-neutral-100">
                  {experience.role}
                </h3>

                <p className="mb-4 text-sm font-medium text-purple-300">
                  {experience.company}
                  {experience.client &&
                    experience.client !== experience.company && (
                      <span className="text-neutral-400">
                        {" "}
                        • Client: {experience.client}
                      </span>
                    )}
                </p>

                <ul className="mb-5 space-y-2 text-sm text-neutral-300 leading-relaxed list-disc list-inside">
                  {experience.description.map((point, idx) => (
                    <li key={idx} className="pl-1">
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Technology Badges */}
                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="rounded-md border border-neutral-800 bg-slate-950/80 px-2.5 py-1 text-xs font-medium text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
