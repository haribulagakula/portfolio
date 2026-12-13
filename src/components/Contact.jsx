import { useState } from "react";
import { CONTACT } from "../constants";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaCheck, FaCopy } from "react-icons/fa";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div id="contact" className="border-b border-neutral-900 pb-20">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl"
      >
        Get in <span className="text-neutral-500">Touch</span>
      </motion.h2>

      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl grid sm:grid-cols-3 gap-5"
      >
        {/* Location Card */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 text-center backdrop-blur-sm">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
            <FaMapMarkerAlt className="text-lg" />
          </div>
          <p className="text-xs uppercase tracking-wider text-neutral-400 mb-1">
            Location
          </p>
          <p className="text-sm font-medium text-neutral-200">
            {CONTACT.address}
          </p>
        </div>

        {/* One-Click Phone Card */}
        <a
          href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`}
          className="group flex flex-col items-center justify-center rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 text-center backdrop-blur-sm hover:border-cyan-400/50 hover:shadow-[0_0_25px_rgba(34,211,238,0.12)] transition-all duration-300"
        >
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 group-hover:scale-105 transition">
            <FaPhoneAlt className="text-lg" />
          </div>
          <p className="text-xs uppercase tracking-wider text-neutral-400 mb-1">
            Phone (Click to Call)
          </p>
          <p className="text-sm font-medium text-neutral-200 group-hover:text-cyan-300 transition">
            {CONTACT.phone}
          </p>
        </a>

        {/* One-Click Email Card + Copy Button */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 text-center backdrop-blur-sm hover:border-cyan-400/50 transition-all duration-300">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
            <FaEnvelope className="text-lg" />
          </div>
          <p className="text-xs uppercase tracking-wider text-neutral-400 mb-1">
            Email
          </p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="text-sm font-medium text-neutral-200 hover:text-cyan-300 transition break-all"
          >
            {CONTACT.email}
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-neutral-700 bg-slate-950/80 px-3 py-1 text-xs font-medium text-neutral-300 hover:border-cyan-400/60 hover:text-cyan-300 transition cursor-pointer"
          >
            {copied ? (
              <>
                <FaCheck className="text-emerald-400" />
                <span className="text-emerald-300">Copied!</span>
              </>
            ) : (
              <>
                <FaCopy />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Footer Copyright */}
      <p className="mt-16 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Srihari Bulagakula. All rights reserved.
      </p>
    </div>
  );
};

export default Contact;
