import { useEffect } from "react";
import About from "./components/About";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Technologies from "./components/Technologies";
import VisitorLog from "./components/VisitorLog";

export const App = () => {
  useEffect(() => {
    // 1. Disable right-click context menu
    const handleContextMenu = (e) => {
      e.preventDefault();
    };

    // 2. Disable Copy (Ctrl/Cmd+C), Cut (Ctrl/Cmd+X), Save (Ctrl/Cmd+S), View Source (Ctrl/Cmd+U)
    const handleKeyDown = (e) => {
      // Allow normal keyboard actions when typing inside Visitor Log inputs
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") {
        return;
      }

      if (
        (e.ctrlKey || e.metaKey) &&
        ["c", "x", "s", "u", "a"].includes(e.key.toLowerCase())
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="overflow-x-hidden text-neutral-300 antialiased selection:bg-cyan-300 selection:text-cyan-900 scroll-smooth">
      {/* Multi-Layered Ambient Background */}
      <div className="fixed top-0 -z-10 h-full w-full bg-slate-950">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />
        <div className="absolute top-[-10%] left-[20%] h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-[120px]" />
        <div className="absolute top-[25%] right-[10%] h-[380px] w-[380px] rounded-full bg-purple-500/15 blur-[120px]" />
      </div>

      <div className="container mx-auto px-8">
        <Navbar />
        <Hero />
        <About />
        <Technologies />
        <div id="experience">
          <Experience />
        </div>
        <Certifications />
        <VisitorLog />
        <div id="contact">
          <Contact />
        </div>
      </div>
    </div>
  );
};

export default App;
