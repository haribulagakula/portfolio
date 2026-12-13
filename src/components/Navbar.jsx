import { FaLinkedin, FaGithub } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="mb-12 lg:mb-20 flex items-center justify-between py-6">
      {/* Crisp Gradient Monogram Logo */}
      <div className="flex flex-shrink-0 items-center">
        <a href="#" aria-label="Home" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 p-[1.5px] shadow-lg shadow-cyan-500/20 transition duration-300 group-hover:scale-105">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950 font-bold tracking-wider text-cyan-300">
              SB
            </div>
          </div>
          <span className="hidden sm:inline text-sm font-semibold tracking-widest text-neutral-300 group-hover:text-white transition">
            SRIHARI<span className="text-cyan-400"> BULAGAKULA</span>
          </span>
        </a>
      </div>

      {/* Section Navigation Links */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-400">
        <a href="#experience" className="hover:text-cyan-400 transition">
          Experience
        </a>
        <a href="#certifications" className="hover:text-cyan-400 transition">
          Certifications
        </a>
        <a href="#visitor-log" className="hover:text-cyan-400 transition">
          Visitor Log
        </a>
        <a href="#contact" className="hover:text-cyan-400 transition">
          Contact
        </a>
      </div>

      {/* Social Links */}
      <div className="flex items-center justify-center gap-5 text-2xl text-neutral-300">
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn Profile"
          className="hover:text-cyan-400 transition"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub Profile"
          className="hover:text-cyan-400 transition"
        >
          <FaGithub />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
