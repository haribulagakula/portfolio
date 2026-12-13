import { CERTIFICATIONS, RECOMMENDATION } from "../constants";
import { motion } from "framer-motion";
import { FaAward, FaQuoteLeft } from "react-icons/fa";

const Certifications = () => {
  return (
    <div id="certifications" className="border-b border-neutral-900 pb-20">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl"
      >
        Certifications <span className="text-neutral-500">&amp; Endorsement</span>
      </motion.h2>

      {/* Certifications Grid */}
      <div className="mx-auto max-w-4xl grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        {CERTIFICATIONS.map((cert, index) => (
          <motion.div
            key={index}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="flex flex-col justify-between rounded-xl border border-neutral-800 bg-neutral-900/40 p-5 hover:border-cyan-500/40 transition"
          >
            <div>
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400">
                <FaAward className="text-lg" />
              </div>
              <h3 className="text-sm font-semibold text-neutral-100 leading-snug">
                {cert.title}
              </h3>
            </div>

            <div className="mt-4 pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs text-neutral-400">
              <span>{cert.issuer}</span>
              <span className="rounded bg-neutral-800 px-2 py-0.5 text-cyan-300">
                {cert.year}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Colleague Recommendation Card */}
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-4xl rounded-2xl border border-neutral-800 bg-gradient-to-br from-neutral-900/70 to-slate-950 p-6 md:p-8"
      >
        <FaQuoteLeft className="text-2xl text-cyan-500/40 mb-4" />
        <p className="text-neutral-300 italic leading-relaxed text-sm md:text-base">
          "{RECOMMENDATION.quote}"
        </p>
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
          <span className="font-semibold text-cyan-300 text-sm">
            — {RECOMMENDATION.author}
          </span>
          <span className="text-neutral-400">{RECOMMENDATION.context}</span>
        </div>
      </motion.div>
    </div>
  );
};

export default Certifications;
