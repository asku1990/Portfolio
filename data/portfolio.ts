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
  status?: "In production";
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
    tagline: "Building reliable digital solutions.",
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
      "I build web and mobile applications and improve existing systems. I start by understanding how people use a system, then choose the tools that fit the problem.",
      "At BeyondOS, I led the design and development of a gaming CMS. At Coubonga, I updated a web application’s interface in Angular, using the designer’s Figma mockups as a starting point, and contributed to its ASP.NET Core backend.",
      "At Monidor, I built iOS and Android prototypes with React Native and Expo, including native integrations and push notifications.",
      "For the Finnish Beagle Association, I migrated legacy data to PostgreSQL and maintain the new database platform in production on Azure. I also manage the association’s Microsoft 365 environment, including user accounts, mailboxes, domains, and DNS.",
      "Before moving into software engineering, I worked in construction and customer service, coordinating deliveries and handling last-minute changes with customers and production teams. I use AI-assisted tools in software development and am currently exploring how to apply them to integrations and workflow automation.",
    ],
    highlights: [
      {
        label: "Most recent role",
        value: "Full-Stack Developer, Work-Based Training at Coubonga Oy (Jun 2026 – Nov 2026)",
      },
      {
        label: "Education",
        value: "BEng in Information Technology, Oulu University of Applied Sciences (03/2025)",
      },
      {
        label: "Focus",
        value: "Software development, data migrations, system integrations, and cloud operations.",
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
        "Modernized the Finnish Beagle Association’s legacy PHP and MariaDB database into a production platform on Azure. It provides public access to registry records, trial and show results, and tools for pedigree and breeding research.",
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
            body: "The first production release went live on November 26, 2026. The service provides public search and authenticated administration. I maintain the Azure deployment, and restoration from a production database backup has been tested.",
          },
        ],
      },
    },
    {
      title: "Gaming CMS Content Tools",
      projectType: "Company",
      company: "BeyondOS",
      description:
        "Collaborated with the CMS team to improve the user experience of maintaining game content, with a focus on clear workflows and reliable updates.",
      tags: [
        "CMS",
        "Content Workflows",
        "UX",
        "Tailwind CSS",
        "shadcn/ui",
        "Next.js",
        "TypeScript",
        "Prisma",
        "MySQL",
        "Postman",
        "AWS EC2",
        "AWS S3",
      ],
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
            body: "The new CMS design significantly improved usability and made content management more efficient for the CMS team. Workflows became clearer, maintenance became easier, and the system provided a stronger foundation for future development. This project demonstrates my ability to design systems from the ground up, collaborate closely with cross-functional teams, and deliver practical solutions in a production environment.",
            bullets: [],
          },
        ],
        media: [],
      },
    },
    {
      title: "Cross-Platform Prototypes",
      projectType: "Company",
      company: "Monidor Oy",
      description:
        "Built iOS and Android prototypes from existing Java apps using React Native and Expo. Built custom native modules / platform integrations (Swift/Kotlin) when RN libraries were insufficient (incl. Wi-Fi-related functionality). Integrated push notifications via Node.js service + FCM configured for APNs.",
      tags: [
        "React Native",
        "Expo",
        "Node.js",
        "FCM",
        "APNs",
        "Xcode",
        "iOS Simulator",
        "Android Studio",
        "Android Simulator",
        "TestFlight",
        "App Store Connect",
      ],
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
            body: "The main challenge was replicating the existing Java application model for iOS and Android without changing the backend. This was solved by using React Native/Expo as the primary approach, building custom native modules / platform integrations (Swift/Kotlin) when RN libraries were insufficient (including Wi-Fi-related functionality), and introducing a Node.js service + FCM configured for APNs for push notifications.",
            bullets: [],
          },
          {
            heading: "Outcomes",
            body: "The result was a working iOS prototype that extended the system to iOS users and validated a cross-platform approach using a single codebase.",
            bullets: [],
          },
        ],
        media: [],
      },
    },
    {
      title: "Resume-and-CV Platform",
      projectType: "Personal",
      description:
        "A web-based resume platform built with React and Node.js/Express, backed by MySQL and JWT authentication. Includes sections for contact info, language skills, and recommendations, with admin pages for user management. Previously hosted on Heroku (currently offline).",
      tags: ["React", "Node.js", "Express", "MySQL", "JWT", "Heroku"],
      image: "/globe.svg",
      links: [
        {
          label: "Frontend Repo",
          href: "https://github.com/asku1990/resume_web",
        },
        {
          label: "Backend Repo",
          href: "https://github.com/asku1990/resume_server",
        },
      ],
      details: {
        sections: [
          {
            heading: "Problem",
            body: "Early in my studies, I wanted a way to showcase my skills, education, and experience in a structured and customizable format beyond a static CV.",
            bullets: [],
          },
          {
            heading: "Role & approach",
            body: "I designed and built a full-stack web application to manage resume content, including contact information, language skills, and recommendations. The platform included basic admin functionality for content management and authentication, and was used as a learning and showcase project during my studies.",
            bullets: [],
          },
          {
            heading: "Outcomes",
            body: "The project served as a practical full-stack learning experience and a foundation for understanding authentication, data modeling, and deployment. As my portfolio and experience evolved, maintaining a large custom resume platform was no longer necessary, and the project is now kept as a reference rather than an actively developed product.",
            bullets: [],
          },
        ],
        media: [],
      },
    },
    {
      title: "Help Tool v1 (Car Management)",
      projectType: "Personal",
      description:
        "A car expenses tracker built with Next.js and Prisma, hosted on Vercel with a Neon PostgreSQL database. Tracks vehicles, fuel fill-ups, expenses, and L/100km + cost/km stats.",
      tags: [
        "Next.js",
        "Tailwind CSS",
        "shadcn/ui",
        "TanStack Query",
        "Prisma",
        "PostgreSQL",
        "Neon",
        "Vercel",
      ],
      image: "/globe.svg",
      links: [{ label: "Repository", href: "https://github.com/asku1990/help-tool-v1" }],
      details: {
        sections: [
          {
            heading: "Problem",
            body: "Managing expenses, maintenance, and fuel consumption across multiple family cars was fragmented and difficult to track consistently over time.",
            bullets: [],
          },
          {
            heading: "Role & approach",
            body: "I designed and built a focused web application to centralize vehicle-related data, including expenses, fuel usage, and maintenance history. The application is used to track metrics such as L/100km, cost per kilometer, tire life, and oil changes, keeping all information in one place.",
            bullets: [],
          },
          {
            heading: "Outcomes",
            body: "The result is a practical tool that helps monitor running costs and maintenance needs across multiple vehicles. The application provides a clear overview of car-related data and serves as a solid foundation for building additional, focused tools separately if needed.",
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
        "Designed and implemented part of a Raspberry Pi-based UI for a portable band saw using Python, Tkinter, and MQTT.",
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
  ],
  skills: {
    title: "Skills",
    description: "Tools and practices I use to build, integrate, and maintain software systems.",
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
          "ASP.NET Core",
          "C#",
          "React Native",
          "Expo",
          "Python",
          "Git",
          "Vitest",
          "Playwright",
        ],
      },
      {
        category: "Data & Integrations",
        items: [
          "SQL",
          "REST APIs",
          "Entity Framework Core",
          "PostgreSQL",
          "MySQL",
          "Microsoft SQL Server (MSSQL)",
          "Prisma",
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
          "AWS (EC2, S3)",
          "Docker",
          "Vercel",
          "CI/CD with GitHub Actions",
          "Monitoring",
          "Database backups",
        ],
      },
      {
        category: "IT Systems",
        items: ["Microsoft 365", "User management", "Mailbox administration", "Domains & DNS"],
      },
      {
        category: "AI-assisted Development & Automation",
        items: ["Claude Code", "OpenCode", "Codex", "MCP", "n8n (training)"],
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
        "Developed frontend features with Angular and TypeScript and updated a web application’s interface using the designer’s Figma mockups as a starting point.",
        "Worked on backend development with ASP.NET Core and C#, REST APIs, Entity Framework Core, SQL Server databases, and Azure cloud services.",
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
      degree: "Degree Programme in Information Technology, Option of Software Development",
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
