import project1 from "../assets/projects/project-1.png";

export const HERO_CONTENT = `Senior ECM and Workflow Engineer with 11+ years of experience delivering secure, compliant, and scalable document management ecosystems across Fortune 500 financial services and healthcare enterprises. Specialized in end-to-end solution architecture, custom IBM Content Navigator (ICN) plug-ins, and high-throughput workflow automation leveraging IBM FileNet P8, CMOD, Case Manager, and IBM BAW.`;

export const ABOUT_TEXT = `I specialize in architecting and delivering end-to-end enterprise content and workflow platforms across the full software development lifecycle. My technical focus includes building custom IBM Content Navigator (ICN) plug-ins, External Data Services (EDS), custom Dojo widgets, and resilient SOAP/REST integrations deployed on IBM WebSphere and Red Hat OpenShift.

Beyond hands-on development and performance tuning using ACCE, FEM, and Case Builder, I partner directly with business and compliance stakeholders to translate operational bottlenecks into scalable technical architectures—while mentoring engineering teams on IBM FileNet, ICN, Case Manager, and BAW best practices.`;


export const EXPERIENCES = [
  {
    year: "May 2025 - Present",
    role: "Software Engineer-II / Assistant Vice President",
    company: "Truist Bank",
    client: "Truist Bank",
    description: [
      <>
        Architect and develop enterprise document management and retrieval solutions using IBM FileNet Content Engine v5.5, IBM Content Navigator (ICN 3.0.11), and IBM Content Manager OnDemand (CMOD).
      </>,
      <>
        Build custom ICN plug-ins, Dojo 1.10 UI extensions, and Java/JDBC backend services to streamline high-volume banking document ingestion and search workflows.
      </>,
      <>
        Manage application deployments, performance tuning, and database integrations across IBM WebSphere Application Server 9.x and IBM DB2 environments.
      </>,
    ],
    technologies: [
      "IBM CMOD",
      "IBM Content Navigator 3.0.11",
      "IBM FileNet Content Engine v5.5",
      "Java 1.8",
      "JDBC",
      "Dojo 1.10",
      "IBM WebSphere 9.x",
      "IBM DB2",
      "Log4j",
    ],
  },
  {
    year: "Jan 2024 - May 2025",
    role: "Sr. Associate - Projects (ECM Domain)",
    company: "Cognizant Technology Solutions",
    client: "Optum / UnitedHealth Group (UHG)",
    description: [
      <>
        Designed and customized IBM Content Navigator (ICN) desktops and developed specialized IRIS and PAS image viewer plug-ins to support healthcare document review workflows.
      </>,
      <>
        Led technical prerequisite assessments and migration planning from legacy IBM Image Services 4.2 to FileNet P8 5.5.
      </>,
      <>
        Engineered automated business workflows, custom components, and database-driven reporting modules backed by MS SQL Server 2019.
      </>,
      <>
        Executed environment promotions and release migrations across DEV, SIT, and UAT while partnering with QA teams to resolve integration defects.
      </>,
    ],
    technologies: [
      "IBM FileNet Content Engine v5.5",
      "IBM Image Services 4.2",
      "IBM Content Navigator 3.0.11",
      "Java 1.8",
      "Dojo 1.10",
      "JDBC",
      "IBM WebSphere 9.x",
      "MS SQL Server 2019",
      "Log4j",
    ],
  },
  {
    year: "May 2020 - Dec 2023",
    role: "IBM FileNet & Case Manager Developer",
    company: "IBM Corporation",
    client: "Anthem / Elevance Health",
    description: [
      <>
        Deployed and configured containerized IBM FileNet applications on Red Hat OpenShift alongside IBM BAW 20.x and Case Manager 5.5.
      </>,
      <>
        Built custom ICN desktops, search templates, entry templates, and External Data Services (EDS) to dynamically populate document class metadata.
      </>,
      <>
        Developed custom Dojo widgets for search, property layouts, case view modules, response validations, and document annotation plug-ins.
      </>,
      <>
        Configured shared In-basket filters across enterprise solutions and utilized FileNet Deployment Manager (FDM 5.5) for automated artifact promotion across environments.
      </>,
    ],
    technologies: [
      "IBM BAW 20.x",
      "IBM Case Manager 5.5",
      "IBM Content Navigator",
      "IBM FileNet P8",
      "Red Hat OpenShift",
      "Java 1.8",
      "Dojo 1.8",
      "IBM DB2",
      "IBM CMOD",
    ],
  },
  {
    year: "May 2019 - Apr 2020",
    role: "FileNet & Case Manager Developer",
    company: "HCL Technologies",
    client: "OCBC Bank Singapore",
    description: [
      <>
        Delivered an automated Complaint Management System (CMS) using IBM Case Manager 5.2 and IBM Content Navigator to streamline banking customer service workflows.
      </>,
      <>
        Developed custom Dojo widgets for case views, property layouts, search interfaces, and client-side response validation.
      </>,
      <>
        Designed case workflows, custom In-basket filters, and SQL-backed operational reports, managing end-to-end promotions across DEV, SIT, and UAT.
      </>,
    ],
    technologies: [
      "IBM Case Manager 5.2",
      "IBM Content Navigator 2.0.3",
      "IBM FileNet Content Engine v5.1",
      "Java",
      "Dojo 1.8",
      "IBM WebSphere 7.0",
      "MS SQL Server 2016",
      "IBM CMOD",
    ],
  },
  {
    year: "Jun 2018 - Apr 2019",
    role: "FileNet & Case Manager Developer",
    company: "MITS",
    client: "IBM / Westpac Bank Australia",
    description: [
      <>
        Engineered an automated Credit Card Disputes (CCD) and Sales Practice Remediation (SPR) solution on IBM Case Manager to accelerate banking dispute resolution.
      </>,
      <>
        Built custom Dojo widgets, script adapters, and a Manual Notification Management widget alongside a reusable Generic Notification workflow framework.
      </>,
      <>
        Developed database-backed operational reports and supported environment deployments and SIT defect resolution across WebSphere and FileNet P8.
      </>,
    ],
    technologies: [
      "IBM Case Manager 5.2",
      "IBM Content Navigator 2.0.3",
      "IBM FileNet Content Engine v5.1",
      "Java",
      "Dojo 1.8",
      "IBM WebSphere 7.0",
      "MS SQL Server 2008 R2",
    ],
  },
  {
    year: "Oct 2017 - May 2018",
    role: "IBM Content Navigator Developer",
    company: "MITS",
    client: "Kuvempu University eVerification Portal",
    description: [
      <>
        Developed an enterprise student background verification portal enabling employers to submit candidate records and receive automated verification acknowledgments from the university.
      </>,
      <>
        Built custom IBM Content Navigator 2.0.3 extensions and integrated Content Engine (CE) and Process Engine (PE) APIs with IBM BPM and CMOD.
      </>,
      <>
        Managed environment deployments, supported SIT/UAT testing cycles, and led production go-live support.
      </>,
    ],
    technologies: [
      "IBM Content Navigator 2.0.3",
      "Workplace XT",
      "FileNet CE / PE APIs",
      "IBM BPM",
      "IBM CMOD",
    ],
  },
  {
    year: "Jan 2015 - Sep 2017",
    role: "FileNet Developer",
    company: "MITS",
    client: "Aditya Birla Group (MFL & PFRL)",
    description: [
      <>
        Built an automated expense and reimbursement workflow solution using IBM eForms and FileNet Process Designer to streamline employee, store, and warehouse approval lifecycles.
      </>,
      <>
        Established reusable workflow pattern templates shared across multiple business environments and authored technical and procedural documentation.
      </>,
    ],
    technologies: [
      "IBM FileNet P8 Content Manager",
      "IBM eForms",
      "IBM BPM",
      "IBM Case Manager",
      "IBM Content Navigator",
      "Workplace XT",
      "FileNet CE / PE APIs",
    ],
  },
];

export const PROJECTS = [
  {
    title: "WoW (World of Women) AI",
    image: project1,
    description: [
      <>
        Designed and implemented a <strong className="font-black">Retrieval-Augmented Generation (RAG)</strong> architecture using <strong className="font-black">Pinecone</strong> for vector database management and <strong className="font-black">OpenAI</strong> for language model generation.
      </>,
      <>
        Developed and deployed a scalable iOS application using <strong className="font-black">Swift</strong> to integrate the RAG-based system for user interaction.
      </>,
      <>
        Implemented backend services to log and manage user details and chat history in <strong className="font-black">Azure Cosmos DB</strong> for real-time data persistence.
      </>,
      <>
        Deployed the <strong className="font-black">iOS application</strong> on the App Store after thorough beta testing and user feedback collection through TestFlight.
      </>,
    ],
    technologies: [
      "OpenAI",
      "Pinecone",
      "RAG",
      "Swift (iOS)",
      "Azure Cosmos DB",
      "React",
      "Node.js",
    ],
  },
];

export const CONTACT = {
  address: "Alpharetta, GA",
  phone: "+1-404-960-2496",
  email: "haribulagakula@gmail.com",
};

export const CERTIFICATIONS = [
  {
    title: "IBM FileNet P8 Developer",
    issuer: "IBM",
    year: "2019",
  },
  {
    title: "IBM Certified Solution Designer – Case Manager V5.2.1",
    issuer: "IBM",
    year: "2019",
  },
  {
    title: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    year: "2021",
  },
  {
    title: "IBM Automation Practitioner & Compass",
    issuer: "IBM",
    year: "2021",
  },
  {
    title: "Building AI Skills with Microsoft Copilot & Prompt Engineering",
    issuer: "LinkedIn Learning / Microsoft",
    year: "2026",
  },
];

export const RECOMMENDATION = {
  quote:
    "I rarely come across real talents who stand out like Hari. I had the pleasure of working with him for a year at ABFRL across several project teams. His ability to handle multiple projects simultaneously dramatically increased our team's productivity—and no matter how tense a meeting was, he made sure everyone left with a smile.",
  author: "Saichand J.",
  context: "Colleague • Aditya Birla Fashion & Retail (ABFRL) Engagement",
};
