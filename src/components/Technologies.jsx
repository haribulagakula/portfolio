import { motion } from "framer-motion";

const data = [
  {
    category: "ECM Technologies",
    items: [
      "IBM Case Manager",
      "IBM Content Navigator (ICN)",
      "IBM FileNet P8",
      "IBM BAW",
      "IBM CMOD",
    ],
  },
  {
    category: "Programming & Scripting",
    items: ["Java / J2EE", "Dojo Toolkit", "JavaScript (ES6+)", "React JS"],
  },
  {
    category: "Scientific Packages",
    items: ["NumPy", "Pandas"],
  },
  {
    category: "Database",
    items: ["Oracle", "IBM DB2", "MS SQL Server"],
  },
  {
    category: "ETL Tools",
    items: ["Informatica", "DataStage"],
  },
  {
    category: "Security Systems",
    items: ["LDAP", "OAuth2"],
  },
  {
    category: "Code Repository",
    items: ["GitHub", "SVN"],
  },
  {
    category: "Certification",
    items: ["IBM FileNet P8 Developer", "IBM Certified Solution Designer – Case Manager"],
  },
  {
    category: "Cloud Technologies",
    items: ["Microsoft Azure", "IBM Cloud with RHEL (OpenShift)"],
  },
];

const Technologies = () => {
  return (
    <div id="technologies" className="border-b border-neutral-900 pb-20">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -60 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl"
      >
        Technologies
      </motion.h2>

      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((section, index) => (
          <motion.div
            key={index}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 backdrop-blur-sm shadow-xl hover:border-cyan-400/50 hover:shadow-[0_0_25px_rgba(34,211,238,0.12)] transition-all duration-300"
          >
            <div className="mb-4 flex items-center gap-3 border-b border-neutral-800/80 pb-3">
              <span className="h-5 w-1 rounded-full bg-gradient-to-b from-cyan-400 to-purple-500" />
              <h3 className="text-lg font-semibold tracking-tight text-neutral-100 group-hover:text-cyan-300 transition">
                {section.category}
              </h3>
            </div>

            <ul className="space-y-2.5 pt-1">
              {section.items.map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2.5 text-sm text-neutral-300"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Technologies;
