import { motion } from "framer-motion";
import { FaJava, FaReact, FaDatabase, FaCloud, FaServer } from "react-icons/fa";
import { SiJavascript, SiRedhatopenshift } from "react-icons/si";

const TECH_GROUPS = [
  {
    title: "IBM ECM & BPM Suite",
    icon: <FaServer className="text-2xl text-cyan-400" />,
    skills: [
      "IBM FileNet P8 (CE / PE)",
      "IBM Content Navigator (ICN)",
      "Content Manager OnDemand (CMOD)",
      "IBM Case Manager v5.2 / 5.5",
      "IBM Business Automation Workflow (BAW)",
      "IBM Datacap & eForms",
    ],
  },
  {
    title: "Development & UI Extensions",
    icon: <FaJava className="text-2xl text-purple-400" />,
    skills: [
      "Java / J2EE & JDBC",
      "ICN Plug-ins & EDS",
      "Dojo Toolkit (1.8 / 1.10)",
      "JavaScript (ES6+)",
      "React.js & Tailwind CSS",
      "SOAP & RESTful Web Services",
    ],
  },
  {
    title: "Cloud, Databases & ETL",
    icon: <SiRedhatopenshift className="text-2xl text-pink-400" />,
    skills: [
      "Red Hat OpenShift",
      "IBM WebSphere (7.x / 9.x)",
      "IBM DB2 & MS SQL Server",
      "Oracle Database",
      "Microsoft Azure & IBM Cloud",
      "Informatica DataStage",
    ],
  },
];

const Technologies = () => {
  return (
    <div id="technologies" className="border-b border-neutral-900 pb-20">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl"
      >
        Core <span className="text-neutral-500">Technologies</span>
      </motion.h2>

      <div className="mx-auto max-w-5xl grid md:grid-cols-3 gap-6">
        {TECH_GROUPS.map((group, index) => (
          <motion.div
            key={index}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 backdrop-blur-sm hover:border-cyan-400/50 hover:shadow-[0_0_25px_rgba(34,211,238,0.12)] transition-all duration-300"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-800 bg-slate-950">
                {group.icon}
              </div>
              <h3 className="text-base font-semibold text-neutral-100">
                {group.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {group.skills.map((skill, sIndex) => (
                <span
                  key={sIndex}
                  className="rounded-lg border border-neutral-800 bg-slate-950/80 px-3 py-1.5 text-xs font-medium text-neutral-300 hover:border-cyan-500/40 hover:text-cyan-300 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Technologies;
