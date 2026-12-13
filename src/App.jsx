import About from "./components/About";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Technologies from "./components/Technologies";
import VisitorLog from "./components/VisitorLog";

export const App = () => {
  return (
    <div className="overflow-x-hidden text-neutral-300 antialiased selection:bg-cyan-300 selection:text-cyan-900 scroll-smooth">
      {/* Upgraded Multi-Layered Ambient Background */}
      <div className="fixed top-0 -z-10 h-full w-full bg-slate-950">
        {/* Subtle Architectural Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />
        {/* Ambient Cyan & Purple Aurora Orbs */}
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
