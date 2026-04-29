export type Metric = {
  value: string;
  label: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  duration: string;
  project: string;
  highlights: string[];
};

export type ProjectHighlight = {
  name: string;
  summary: string;
  impact: string;
  stack: string[];
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export const portfolio = {
  name: "Ankit Thakur",
  title: "Senior Software Developer",
  subtitle: "Frontend-Focused Full Stack Engineer",
  location: "Indore, Madhya Pradesh, India",
  phone: "+91 8602378248",
  email: "ankitthakur3110@gmail.com",
  linkedin: "https://linkedin.com/in/ankit-thakur-4b4bb2160",
  summary:
    "Senior frontend-focused full stack engineer with 6+ years of experience building scalable, high-performance web applications with React, Next.js, and TypeScript. Experienced in frontend architecture, modular systems, backend development, cloud-native engineering, and leading teams on enterprise products.",
  heroLines: [
    "Designing elegant frontend architecture for enterprise-scale products.",
    "Shipping production systems with strong performance, clarity, and ownership."
  ],
  metrics: [
    { value: "6+", label: "Years building production web apps" },
    { value: "10K+", label: "Users on trading and education platforms" },
    { value: "8", label: "Frontend engineers led and mentored" },
    { value: "40%", label: "Performance improvement on key apps" }
  ] satisfies Metric[],
  strengths: [
    "React.js, Next.js, TypeScript, Redux, React Query",
    "Frontend architecture, component systems, performance optimization",
    "Node.js, Express.js, REST APIs, GraphQL, MongoDB, JWT",
    "AWS Lambda, API Gateway, S3, SQS, Cognito, serverless systems",
    "CI/CD pipelines, ETL workflows, Docker, Jenkins, Lighthouse"
  ],
  experiences: [
    {
      company: "Infosys Limited",
      role: "Senior Associate Consultant",
      location: "Indore, India",
      duration: "Oct 2022 - Present",
      project: "BOFA — Equity & Funds Order Management Platform",
      highlights: [
        "Promoted to team lead and managing 8 frontend developers on an enterprise trading platform used by 10,000+ users across international and domestic markets.",
        "Architected scalable frontend foundations including component architecture, state management patterns, and modular structure for maintainability.",
        "Delivered three production modules end to end: International Equity, Domestic Equity, and Options Trading, while leading the Mutual Funds module.",
        "Improved application performance by roughly 30-40% through lazy loading, code splitting, and rendering optimization.",
        "Reduced production defects by roughly 20-25% by setting coding standards and leading rigorous code reviews."
      ]
    },
    {
      company: "Infosys Limited",
      role: "Senior Associate Consultant",
      location: "Indore, India",
      duration: "Oct 2022 - Dec 2023",
      project: "Xperimentor — Education SaaS Platform",
      highlights: [
        "Built full-stack features for quizzes, dashboards, course management, and real-time communication on a platform used by 10,000+ users.",
        "Created reusable frontend components that reduced development effort by roughly 20-30% and improved design consistency.",
        "Designed backend APIs for authentication, user management, and content delivery with secure data handling.",
        "Implemented real-time features and analytics tracking to improve engagement and platform insight."
      ]
    },
    {
      company: "Blazeclan Technologies Pvt. Ltd.",
      role: "Cloud Application Developer",
      location: "Pune, India",
      duration: "Jan 2020 - Oct 2022",
      project: "Blaze CMP — Cloud Management Platform",
      highlights: [
        "Owned end-to-end development of a multi-cloud SaaS platform serving 40+ enterprise clients, 150+ cloud accounts, and 2,000-3,000 active users.",
        "Built interactive dashboards, alerting systems, and reporting interfaces in React and TypeScript.",
        "Developed backend services inside a serverless architecture for efficient multi-source cloud data handling.",
        "Implemented infrastructure-as-code and CI/CD pipelines to improve release reliability and reduce manual intervention.",
        "Maintained ETL pipelines for real-time and historical analytics at scale."
      ]
    },
    {
      company: "Blazeclan Technologies Pvt. Ltd.",
      role: "Cloud Application Developer",
      location: "Pune, India",
      duration: "Jun 2020 - Oct 2020",
      project: "EHG — Education Horizon Group",
      highlights: [
        "Built responsive frontend architecture using React.js and TypeScript for role-based dashboards.",
        "Delivered rich UI with Ant Design for assignments, attendance, grading, and notifications.",
        "Used hooks and context patterns to create maintainable and scalable component structures.",
        "Optimized performance with lazy loading, code splitting, and memoization on complex interfaces."
      ]
    }
  ] satisfies ExperienceItem[],
  projects: [
    {
      name: "BOFA Trading Platform",
      summary:
        "A large-scale order management experience for equity, options, and mutual funds across multiple markets.",
      impact:
        "Led the frontend team, improved performance by 30-40%, and delivered core production modules for 10,000+ users.",
      stack: ["React", "TypeScript", "Redux", "Performance Tuning", "Architecture"]
    },
    {
      name: "Blaze CMP",
      summary:
        "A multi-cloud SaaS platform combining monitoring, ticketing, analytics, and operational visibility.",
      impact:
        "Owned end-to-end product delivery for 40+ enterprise clients with serverless backend services and ETL pipelines.",
      stack: ["React", "TypeScript", "AWS", "Serverless", "ETL"]
    },
    {
      name: "Xperimentor",
      summary:
        "An education platform covering quizzes, course management, dashboards, and real-time communication.",
      impact:
        "Built full-stack features, analytics, and reusable UI primitives for a 10,000+ user product.",
      stack: ["Next.js", "Node.js", "REST APIs", "Realtime", "Analytics"]
    }
  ] satisfies ProjectHighlight[],
  skillGroups: [
    {
      title: "Frontend",
      items: ["React.js", "Next.js", "TypeScript", "Redux Toolkit", "React Query", "Storybook", "Vite"]
    },
    {
      title: "Styling and UX",
      items: ["Tailwind CSS", "Material UI", "Bootstrap", "SCSS", "LESS", "Google Analytics", "Figma"]
    },
    {
      title: "Backend",
      items: ["Node.js", "Express.js", "REST APIs", "GraphQL", "MongoDB", "Mongoose", "JWT", "Microservices"]
    },
    {
      title: "Cloud and Delivery",
      items: ["AWS Lambda", "API Gateway", "S3", "SQS", "Cognito", "CloudFormation", "Jenkins", "Docker"]
    },
    {
      title: "Quality",
      items: ["Jest", "React Testing Library", "Cypress", "Lighthouse", "Web Vitals", "Postman", "Git", "Jira"]
    }
  ] satisfies SkillGroup[],
  achievements: [
    "Received 5+ Spot Awards at Infosys for exceptional performance and high-quality delivery.",
    "Recognized multiple times as Best Performer for outstanding quarterly and monthly contributions.",
    "Promoted from Associate Consultant to Senior Associate Consultant based on technical leadership and impact.",
    "Led frontend architecture and mentored a team of 8 developers on a high-visibility enterprise trading platform."
  ],
  education: {
    degree: "Bachelor of Engineering — Information Technology",
    school: "Acropolis Institute of Technology and Research (RGPV)",
    duration: "Aug 2016 - Jun 2020",
    score: "CGPA: 7.68 / 10"
  },
  languages: ["English (Professional Proficiency)", "Hindi (Native)"]
};
