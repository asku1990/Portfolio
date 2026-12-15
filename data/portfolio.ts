export type Link = {
  label: string;
  href: string;
};

export type Hero = {
  name: string;
  role: string;
  tagline: string;
  summary: string;
  location: string;
  ctaPrimary: Link;
  ctaSecondary: Link;
};

export type About = {
  title: string;
  paragraphs: string[];
  highlights: Array<{
    label: string;
    value: string;
  }>;
};

export type ProjectDetailsSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type ProjectDetailsMedia = {
  kind: "image" | "video";
  src: string;
  alt?: string;
  caption?: string;
};

export type ProjectDetails = {
  overview?: string;
  sections: ProjectDetailsSection[];
  media?: ProjectDetailsMedia[];
};

export type Project = {
  title: string;
  projectType: "Personal" | "Company" | "Association project";
  status?: "In production" | "In active use" | "Prototype" | "Archived" | "Demo testing";
  company?: string;
  description: string;
  tags: string[];
  image: string;
  links: Link[];
  details?: ProjectDetails;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Skills = {
  title: string;
  description: string;
  aiWorkflow: { title: string; paragraphs: string[] };
  groups: SkillGroup[];
  languages: string[];
  additionalExperience?: {
    title: string;
    description: string;
  };
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
};

export type Education = {
  school: string;
  degree: string;
  period: string;
  highlights: string[];
};

export type Contact = {
  title: string;
  description: string;
  email: string;
  location: string;
  socials: Array<{
    label: string;
    href: string;
  }>;
};

export type PortfolioData = {
  hero: Hero;
  about: About;
  projects: Project[];
  skills: Skills;
  education: Education[];
  experience: Experience[];
  contact: Contact;
};

export const portfolioData: PortfolioData = {
  hero: {
    name: "Aki-Petteri Kuivas",
    role: "Software Engineer",
    tagline: "Building reliable software. Connecting systems. Solving real-world problems.",
    summary:
      "I build web and mobile applications, modernize existing systems, and integrate data and services. Based in Oulu, Finland.",
    location: "Oulu, Finland",
    ctaPrimary: {
      label: "View Projects",
      href: "#projects",
    },
    ctaSecondary: {
      label: "About Me",
      href: "#about",
    },
  },
  about: {
    title: "About",
    paragraphs: [
      "I start by asking how people use a system and what happens when something goes wrong. For the Finnish Beagle Association, that meant preserving pedigree links during a database migration and giving administrators a way to catch errors before importing new records.",
      "I migrated the registry to PostgreSQL and now maintain the platform on Azure. I monitor production, investigate database issues, and manage the association’s Microsoft 365 accounts, mailboxes, domains, and DNS.",
      "At Coubonga, I adapted an Angular portal for phones, added English language support, and worked on the ASP.NET Core backend with SQL Server and Azure. At BeyondOS, I led the design and development of a gaming CMS. At Monidor, I built iOS and Android prototypes with native integrations.",
      "Before moving into software engineering, I spent over a decade in construction and customer service, including regional supervisory roles. When concrete deliveries changed at short notice, I coordinated with customers, drivers, and production teams. That experience still shapes the questions I ask when designing software: who needs to know about a change, and what do they need to do next?",
    ],
    highlights: [
      {
        label: "Current responsibility",
        value: "Production operations for the Finnish Beagle Association’s database on Azure",
      },
      {
        label: "Latest company experience",
        value: "Full-Stack Developer, Work-Based Training at Coubonga Oy (Jun 2026 – Nov 2026)",
      },
      {
        label: "Education",
        value: "BEng in Information Technology, Oulu University of Applied Sciences (03/2025)",
      },
      {
        label: "Thesis",
        value:
          "Push notifications in a cross-platform application: a prototype of a routing server and Android/iOS apps.",
      },
    ],
  },
  projects: [
    {
      title: "Beagle Database Platform",
      projectType: "Association project",
      company: "Suomen Beaglejärjestö ry",
      status: "In production",
      description:
        "I migrated the Finnish Beagle Association’s registry to PostgreSQL and maintain it on Azure. Breeders can search pedigrees and results, while administrators can preview changes before importing records.",
      tags: [
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "Azure",
        "Data migration",
        "Vitest",
        "Playwright",
      ],
      image: "/globe.svg",
      links: [
        { label: "Live production system", href: "https://tietokanta.beaglejarjesto.fi" },
        { label: "GitHub repository", href: "https://github.com/asku1990/BeagleAppV2" },
      ],
      details: {
        sections: [
          {
            heading: "Problem",
            body: "The association needed to replace a PHP and MariaDB system that was difficult to maintain while preserving registry records, pedigree relationships, and historical trial and show results.",
          },
          {
            heading: "Role & approach",
            body: "I designed the replacement as a TypeScript monorepo. The Next.js web app, server logic, and Prisma database access live in separate packages, with shared contracts defining the data exchanged between the web app and server. I migrated the legacy data to PostgreSQL and deployed the platform to the association’s Azure environment.",
          },
          {
            heading: "Technical challenges & solutions",
            body: "The migration preserved relationships between dogs, pedigrees, and results in the new schema. For ongoing registry updates, administrators can preview Finnish Kennel Club Excel imports, review new and updated records, and see blocking errors before saving.",
          },
          {
            heading: "Outcomes",
            body: "The service went live on November 26, 2026, with public search and authenticated administration. I monitor production with Azure Monitor and keep development separate on Vercel and Neon. Restoration from a production database backup has been tested.",
          },
          {
            heading: "Release checks",
            body: "For each pull request, CI checks types, runs Playwright end-to-end tests, and enforces a minimum of 75% unit test coverage in each of six packages.",
          },
        ],
        media: [
          {
            kind: "image",
            src: "/beagle-architecture.svg",
            alt: "The Next.js app calls the server through an API client. The server uses Prisma to access Azure Database for PostgreSQL.",
            caption: "Production architecture and shared TypeScript contracts.",
          },
          {
            kind: "image",
            src: "/beagle-pairing.jpg",
            alt: "Finnish registry interface for finding and selecting two dogs for a virtual pairing.",
            caption: "Breeders can explore a potential pairing before making breeding decisions.",
          },
        ],
      },
    },
    {
      title: "Gaming CMS Content Tools",
      projectType: "Company",
      company: "BeyondOS",
      description:
        "Led the design and development of a gaming CMS and worked with the content team to simplify editing workflows and make updates more reliable.",
      tags: ["Next.js", "TypeScript", "Prisma", "Amazon EC2", "Amazon S3", "Amazon RDS for MySQL"],
      image: "/window.svg",
      links: [],
      details: {
        sections: [
          {
            heading: "Problem",
            body: "The existing gaming CMS no longer supported the evolving needs of the product or the CMS team. Content workflows were difficult to maintain, usability issues slowed down daily work, and the structure did not scale well as new content types and features were added. There was a clear need for a more flexible, maintainable, and user-friendly solution.",
            bullets: [],
          },
          {
            heading: "Role & approach",
            body: "I took ownership of designing a new CMS from scratch, using the existing system as a reference to identify what worked and what needed improvement. This included planning structure, workflows, and UI patterns before implementation. I worked closely with another developer and the CMS team to understand real workflow requirements, iterate on ideas, and validate design decisions early. The goal was to improve usability and reliability without disrupting ongoing development.",
            bullets: [],
          },
          {
            heading: "Technical challenges & solutions",
            body: "Key challenges included redesigning content workflows, defining clearer data structures, and building an interface that remained intuitive while supporting complex content needs. We addressed these by simplifying UI patterns, improving validation and feedback, and aligning frontend and backend changes to support predictable and safe content updates. This required careful coordination between frontend components, backend APIs, and database models to ensure consistency across environments.",
            bullets: [],
          },
          {
            heading: "Outcomes",
            body: "The CMS team adopted the new system for managing game content. It introduced clearer editing workflows and improved validation for content updates. Further development ended when BeyondOS changed its business direction.",
            bullets: [],
          },
        ],
        media: [],
      },
    },
    {
      title: "Web Portal V2",
      projectType: "Company",
      company: "Coubonga Oy",
      status: "Demo testing",
      description:
        "Modernized the user interface of an existing Angular business portal, introduced responsive layouts, and added English language support. V2 was in demo testing when my training ended in November 2026.",
      tags: ["Angular", "TypeScript", "Figma", "Responsive UI", "Localization"],
      image: "/window.svg",
      links: [],
      details: {
        sections: [
          {
            heading: "Problem",
            body: "The existing portal served both customer companies and Coubonga’s administrators. It was available only in Finnish and was not usable on phones.",
          },
          {
            heading: "Role & approach",
            body: "I implemented the updated visual design from the designer’s Figma mockups in the existing Angular and TypeScript codebase.",
          },
          {
            heading: "Technical challenges & solutions",
            body: "I adapted the layouts to work on phones as well as desktops across the customer and administrative environments, and added English alongside Finnish in the existing frontend. The V2 update also required changes to the existing backend.",
          },
          {
            heading: "Outcomes",
            body: "The updated V2 interface and English language support were in demo testing when my work-based training ended in November 2026.",
          },
        ],
      },
    },
    {
      title: "Help Tool – Vehicle Management",
      projectType: "Personal",
      description:
        "Built a web app to track fuel consumption, running costs, maintenance history, and tire sets across multiple vehicles, with Google sign-in and access permissions for each vehicle.",
      tags: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "NextAuth.js",
        "Vercel",
        "Neon PostgreSQL",
        "Cloudflare R2",
        "Vitest",
        "Playwright",
      ],
      image: "/globe.svg",
      links: [{ label: "Repository", href: "https://github.com/asku1990/help-tool-v1" }],
      details: {
        sections: [
          {
            heading: "Problem",
            body: "Fuel, maintenance, tire changes, and expenses for multiple family vehicles were tracked separately, making it hard to compare running costs or find past service records.",
          },
          {
            heading: "Role & approach",
            body: "I independently designed and built the app, from the vehicle overview and record-entry workflows to the PostgreSQL data model and API. I added Google sign-in and server-side checks for owner, editor, and viewer permissions on each vehicle. I configured scheduled PostgreSQL backups to Cloudflare R2 and implemented private attachment storage for vehicles, expenses, and fuel fill-ups in the staging environment.",
          },
          {
            heading: "Technical challenges & solutions",
            body: "Consumption calculations combine partial fill-ups between full tanks and weight averages by distance. The server calculates summaries from the full record history, independently of pagination. Tire mileage distinguishes confirmed odometer readings from estimates and incomplete history. Vitest and Playwright provide automated coverage.",
          },
          {
            heading: "Outcomes",
            body: "The app brings fuel and expense trends, maintenance history, and tire changes into one place. Users can review costs per vehicle and share access without giving everyone permission to edit records.",
          },
        ],
      },
    },
    {
      title: "Cross-Platform Prototypes",
      projectType: "Company",
      company: "Monidor Oy",
      status: "Prototype",
      description:
        "Built iOS and Android prototypes for device configuration and remote monitoring, including native integrations and push notifications.",
      tags: ["React Native", "Expo", "Swift", "Kotlin", "Node.js", "FCM", "APNs"],
      image: "/window.svg",
      links: [],
      details: {
        sections: [
          {
            heading: "Problem",
            body: "The existing Java application supported Android users only. An iOS prototype was needed to support configuration, remote monitoring, and push notifications without changing the existing backend.",
            bullets: [],
          },
          {
            heading: "Role & approach",
            body: "I built an iOS application prototype using React Native and Expo. Although iOS was the primary target, the same codebase could also run on Android, allowing quick cross-platform validation.",
            bullets: [],
          },
          {
            heading: "Technical challenges & solutions",
            body: "I reused the existing backend and built native integrations in Swift and Kotlin for platform functionality that React Native libraries did not cover, including Wi-Fi. A Node.js service handled push notifications through Firebase Cloud Messaging, with APNs configured for iOS.",
            bullets: [],
          },
          {
            heading: "Outcomes",
            body: "The working iOS prototype validated that the same React Native codebase could support both platforms without replacing the existing backend.",
            bullets: [],
          },
        ],
        media: [],
      },
    },
    {
      title: "Portable Band Saw UI",
      projectType: "Company",
      company: "Takatalvi Oy",
      description:
        "Built part of the Raspberry Pi interface for a portable band saw, using Python and Tkinter for the UI and MQTT for device communication.",
      tags: ["Python", "Tkinter", "MQTT", "Raspberry Pi"],
      image: "/file.svg",
      links: [],
      details: {
        sections: [
          {
            heading: "Problem",
            body: "Takatalvi Oy was developing a portable band saw that required a user interface and supporting software to run on Raspberry Pi devices with wireless communication. The work was in an early development phase.",
            bullets: [],
          },
          {
            heading: "Role & approach",
            body: "I designed and implemented the initial UI and software foundation using Python, targeting Raspberry Pi hardware. The focus was on establishing a clear structure and validating the technical approach for the device and its communication.",
            bullets: [],
          },
          {
            heading: "Technical challenges & solutions",
            body: "Key challenges included working with limited hardware resources and setting up wireless communication between components. These were addressed using a Python-based UI and MQTT for lightweight messaging.",
            bullets: [],
          },
          {
            heading: "Outcomes",
            body: "The result was a solid foundation for the device UI and software architecture. Further development was planned, but my involvement ended when I moved to a new position.",
            bullets: [],
          },
        ],
        media: [],
      },
    },
    {
      title: "Resume-and-CV Platform",
      projectType: "Personal",
      status: "Archived",
      description:
        "Built a full-stack résumé site with an admin interface for managing profile content and user accounts. The hosted site is offline and the source is available for reference.",
      tags: ["React", "Node.js", "Express", "MySQL", "JWT"],
      image: "/globe.svg",
      links: [
        { label: "Frontend repository", href: "https://github.com/asku1990/resume_web" },
        { label: "Backend repository", href: "https://github.com/asku1990/resume_server" },
      ],
      details: {
        sections: [
          {
            heading: "Problem",
            body: "I wanted a way to update and present my skills, education, and experience beyond a static CV.",
          },
          {
            heading: "Role & approach",
            body: "I designed and built the React frontend and Express backend, including an admin interface for managing résumé content and users.",
          },
          {
            heading: "Technical challenges & solutions",
            body: "I modeled profile content in MySQL and used JWT authentication for the admin functionality.",
          },
          {
            heading: "Outcomes",
            body: "I hosted the site on Heroku during my studies. I no longer maintain the hosted site and keep both repositories as a reference.",
          },
        ],
      },
    },
  ],
  skills: {
    title: "Skills",
    description: "Tools and practices I use to build, integrate, and maintain software systems.",
    aiWorkflow: {
      title: "AI-Assisted Software Engineering",
      paragraphs: [
        "I use coding agents to trace existing code, plan changes, draft implementations, and review diffs. I decide which tasks to delegate and which need my direct attention.",
        "In the Beagle project, repository instructions define which packages can access the database and how to handle imports. I review changes against those rules and use automated tests and CI checks to verify the result.",
      ],
    },
    groups: [
      {
        category: "Software Engineering",
        items: [
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "Angular",
          "Tailwind CSS",
          "Node.js",
          "Express",
          "ASP.NET Core",
          "C#",
          "React Native",
          "Expo",
          "Python",
          "Vitest",
          "Playwright",
        ],
      },
      {
        category: "Data & Integrations",
        items: [
          "SQL",
          "REST APIs",
          "Postman",
          "Entity Framework Core",
          "PostgreSQL",
          "MySQL",
          "Microsoft SQL Server (MSSQL)",
          "Prisma",
          "DBeaver",
          "Data migration",
          "Excel imports",
          "MQTT",
        ],
      },
      {
        category: "Cloud & Operations",
        items: [
          "Azure App Service",
          "Azure Database for PostgreSQL",
          "Azure Monitor",
          "AWS (EC2, S3)",
          "Docker",
          "Vercel",
          "Netlify",
          "Neon PostgreSQL",
          "Cloudflare R2",
          "CI/CD with GitHub Actions",
          "Database backups",
        ],
      },
      {
        category: "IT Systems",
        items: ["Microsoft 365", "User management", "Mailbox administration", "Domains & DNS"],
      },
      {
        category: "AI-assisted Development & Automation",
        items: ["OpenCode", "Claude Code", "Codex", "MCP", "AI agent workflows", "n8n (training)"],
      },
      {
        category: "Development Tools",
        items: ["Git", "GitHub", "Bitbucket", "Zed", "Cursor"],
      },
    ],
    languages: ["Finnish (Native)", "English (Basic professional proficiency)", "Swedish (Basic)"],
    additionalExperience: {
      title: "Additional experience",
      description:
        "Native iOS/Android integrations (Swift/Kotlin). PHP (maintenance and minor updates).",
    },
  },
  experience: [
    {
      company: "Coubonga Oy",
      role: "Full-Stack Developer, Work-Based Training",
      period: "Jun 2026 – Nov 2026",
      location: "Oulu",
      highlights: [
        "Completed work-based training as part of Opiframe's Full-Stack Developer Training on November 6, 2026.",
        "Implemented responsive layouts from the designer’s Figma mockups for Web Portal V2 in Angular and TypeScript and added English language support.",
        "Worked on backend development with ASP.NET Core and C#, REST APIs, Entity Framework Core, SQL Server databases, and Azure cloud services.",
        "Used Docker to run Microsoft SQL Server locally for application development and testing.",
        "Maintained and further developed existing applications as part of a development team.",
      ],
    },
    {
      company: "BeyondOS",
      role: "Full-Stack Developer",
      period: "Jan 2025 – Jan 2026",
      location: "Oulu / Hybrid",
      highlights: [
        "Had primary responsibility for designing and developing a new gaming content management system.",
        "Delivered features across other company projects alongside the CMS work.",
        "Used Netlify as part of the web development workflow.",
        "Collaborated with a multinational team to design and ship user-focused features.",
      ],
    },
    {
      company: "Monidor Oy",
      role: "Trainee Software Developer",
      period: "Jun 2024 – Dec 2024",
      location: "Oulu",
      highlights: [
        "Developed iOS and Android prototypes from existing Java apps using React Native and Expo.",
        "Built configuration and remote monitoring apps, including custom native integrations (Swift/Kotlin) when RN libraries were insufficient (incl. Wi-Fi-related functionality).",
        "Integrated push notifications with a Node.js service + FCM configured for APNs.",
        "Tested company hardware and products alongside the mobile applications during development.",
      ],
    },
    {
      company: "Takatalvi Ltd",
      role: "Trainee",
      period: "Feb 2024 – May 2024",
      location: "Oulu",
      highlights: [
        "Designed and implemented parts of a Raspberry Pi-based UI for a portable band saw.",
        "Worked with Python, Tkinter, PyQt, and MQTT for device communication.",
        "Documented UI work and collaborated on hardware and software integration.",
      ],
    },
    {
      company: "Rudus Oy",
      role: "Customer Service Advisor (Palveluneuvoja)",
      period: "Jan 2022 – Jan 2025",
      location: "Northern Finland",
      highlights: [
        "Handled ready-mix concrete customer service, orders, and delivery scheduling.",
        "Coordinated drivers and deliveries to construction sites across Northern Finland.",
        "Managed delivery changes and exceptional situations via phone with customers and production teams.",
        "Supported aggregates customer service in the early phase, expanding logistics and material flow knowledge.",
        "On study leave for most of 2024 while completing my BEng in IT at Oulu UAS.",
      ],
    },
    {
      company: "MR-Pumppaus Oy",
      role: "Concrete Pump Truck Driver",
      period: "Feb 2011 – Jan 2022",
      location: "Finland / On-site",
      highlights: [
        "Pumped and transported ready-mixed concrete for construction projects across Finland.",
        "Worked in field operations nationwide and coordinated site-level execution with customers and teams.",
        "Maintained and repaired pumping equipment to keep operations safe and reliable.",
        "Served as Area Supervisor in Oulu and the Helsinki metropolitan area.",
      ],
    },
  ],
  education: [
    {
      school: "Opiframe",
      degree: "Full-Stack Developer Training",
      period: "Jun 2026 – Nov 2026",
      highlights: [
        "Completed November 6, 2026 · 100 study points (OTP).",
        "Work-based training at Coubonga Oy",
        "Full-stack development",
        "AI-assisted software development",
        "Python, JavaScript, TypeScript, and SQL",
        "React, MERN/Redux, and Angular",
        "AI security, agent-based coding, and AI agents",
        "MCP interfaces and n8n",
        "Application security and user management",
      ],
    },
    {
      school: "Oulu University of Applied Sciences",
      degree: "Bachelor of Engineering (Information Technology) – Software Development",
      period: "Jan 2021 – Mar 2025",
      highlights: [
        "Software Development",
        "Web Development",
        "REST APIs",
        "React Native",
        "Mobile Application Development",
        "Problem Solving",
        "Troubleshooting",
        "Teamwork",
        "Communication",
      ],
    },
    {
      school: "Ammattiopisto Lappia",
      degree:
        "Vocational Qualification in Electrical Engineering, Study Program in Automation Technology and Maintenance, Automation Assembler",
      period: "Aug 2006 – May 2009",
      highlights: [
        "Electrical installations and wiring",
        "Automation system maintenance",
        "Electrical components",
        "Digital control components",
      ],
    },
  ],
  contact: {
    title: "Let's connect",
    description: "Open to new roles and collaborations. Oulu, Finland.",
    email: "aki@a.kesman.eu",
    location: "Oulu, Finland",
    socials: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/akikuivas" },
      { label: "GitHub", href: "https://github.com/asku1990" },
    ],
  },
};
