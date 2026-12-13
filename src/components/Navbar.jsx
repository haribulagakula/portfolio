import logo from "../assets/logo.png";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="mb-12 lg:mb-20 flex items-center justify-between py-6">
      <div className="flex flex-shrink-0 items-center">
        <a href="#" aria-label="Home">
          <img className="mx-2 w-14 lg:w-16" src={logo} alt="Srihari Bulagakula Logo" />
        </a>
      </div>

      {/* Quick Section Links */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-400">
        <a href="#experience" className="hover:text-cyan-400 transition">
          Experience
        </a>
        <a href="#visitor-log" className="hover:text-cyan-400 transition">
          Visitor Log
        </a>
        <a href="#contact" className="hover:text-cyan-400 transition">
          Contact
        </a>
      </div>

      {/* Social Icons */}
      <div className="flex items-center justify-center gap-5 text-2xl text-neutral-300">
        <a
          href="https://www.linkedin.com/in/sriharibulagakula/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn Profile"
          className="hover:text-cyan-400 transition"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com/haribulagakula"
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
