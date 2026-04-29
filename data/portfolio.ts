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
  category: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type ServiceItem = {
  title: string;
  body: string;
};

export type BlogItem = {
  title: string;
  excerpt: string;
  meta: string;
  accent: string;
};

export const portfolio = {
  name: "Ankit Thakur",
  title: "Senior Software Developer",
  subtitle: "Frontend-Focused Full Stack Engineer",
  location: "Indore, Madhya Pradesh, India",
  phone: "+91 8602378248",
  email: "ankitthakur3110@gmail.com",
  linkedin: "https://linkedin.com/in/ankit-thakur-4b4bb2160",
  birthday: "Oct 31, 1998",
  summary:
    "Senior frontend-focused full stack engineer with 6+ years of experience building scalable, high-performance web applications with React, Next.js, and TypeScript. Skilled in frontend architecture, modular systems, backend development, cloud-native engineering, and leading teams on enterprise products.",
  about:
    "I'm Ankit Thakur, a frontend-focused full stack engineer based in Indore, India. I enjoy building scalable web products that stay clear, fast, and maintainable even as the complexity grows. My work blends product thinking, engineering discipline, and UI craftsmanship for teams that need dependable delivery.",
  metrics: [
    { value: "6+", label: "Years of experience" },
    { value: "10K+", label: "Users supported" },
    { value: "8", label: "Frontend engineers led" },
    { value: "40%", label: "Performance improvement" }
  ] satisfies Metric[],
  services: [
    {
      title: "Web Design",
      body: "Designing elegant, high-quality product interfaces with strong structure and readability."
    },
    {
      title: "Web Development",
      body: "Building scalable React and Next.js applications with maintainable architecture."
    },
    {
      title: "Mobile Apps",
      body: "Creating responsive product experiences that translate cleanly across devices."
    },
    {
      title: "Performance",
      body: "Improving load times and rendering efficiency with practical optimization strategies."
    }
  ] satisfies ServiceItem[],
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
      project: "BOFA - Equity & Funds Order Management Platform",
      highlights: [
        "Promoted to team lead and managing 8 frontend developers on an enterprise trading platform used by 10,000+ users across international and domestic markets.",
        "Architected scalable frontend foundations including component architecture, state management patterns, and modular structure for maintainability.",
        "Delivered three production modules end to end: International Equity, Domestic Equity, and Options Trading, while leading the Mutual Funds module.",
        "Improved application performance by roughly 30-40% through lazy loading, code splitting, and rendering optimization."
      ]
    },
    {
      company: "Infosys Limited",
      role: "Senior Associate Consultant",
      location: "Indore, India",
      duration: "Oct 2022 - Dec 2023",
      project: "Xperimentor - Education SaaS Platform",
      highlights: [
        "Built full-stack features for quizzes, dashboards, course management, and real-time communication on a platform used by 10,000+ users.",
        "Created reusable frontend components that reduced development effort by roughly 20-30% and improved design consistency.",
        "Designed backend APIs for authentication, user management, and content delivery with secure data handling."
      ]
    },
    {
      company: "Blazeclan Technologies Pvt. Ltd.",
      role: "Cloud Application Developer",
      location: "Pune, India",
      duration: "Jan 2020 - Oct 2022",
      project: "Blaze CMP - Cloud Management Platform",
      highlights: [
        "Owned end-to-end development of a multi-cloud SaaS platform serving 40+ enterprise clients, 150+ cloud accounts, and 2,000-3,000 active users.",
        "Built interactive dashboards, alerting systems, and reporting interfaces in React and TypeScript.",
        "Developed backend services inside a serverless architecture for efficient multi-source cloud data handling."
      ]
    },
    {
      company: "Blazeclan Technologies Pvt. Ltd.",
      role: "Cloud Application Developer",
      location: "Pune, India",
      duration: "Jun 2020 - Oct 2020",
      project: "EHG - Education Horizon Group",
      highlights: [
        "Built responsive frontend architecture using React.js and TypeScript for role-based dashboards.",
        "Delivered rich UI with Ant Design for assignments, attendance, grading, and notifications.",
        "Optimized performance with lazy loading, code splitting, and memoization on complex interfaces."
      ]
    }
  ] satisfies ExperienceItem[],
  projects: [
    {
      name: "BOFA Trading Platform",
      summary: "A large-scale order management platform for equity, options, and mutual funds across multiple markets.",
      impact:
        "Led the frontend team, improved performance by 30-40%, and delivered core production modules for 10,000+ users.",
      stack: ["React", "TypeScript", "Redux"],
      category: "Web Development"
    },
    {
      name: "Blaze CMP",
      summary: "A multi-cloud SaaS platform combining monitoring, ticketing, analytics, and operational visibility.",
      impact: "Owned end-to-end product delivery for 40+ enterprise clients with serverless backend services.",
      stack: ["AWS", "Serverless", "ETL"],
      category: "Applications"
    },
    {
      name: "Xperimentor",
      summary: "An education platform for quizzes, dashboards, course management, and real-time communication.",
      impact: "Built full-stack features, analytics, and reusable UI primitives for a 10,000+ user product.",
      stack: ["Next.js", "Node.js", "Analytics"],
      category: "Web Development"
    },
    {
      name: "EHG Dashboard",
      summary: "Role-based education dashboard system with assignments, attendance, and notification experiences.",
      impact: "Delivered responsive architecture and rich component flows with strong maintainability.",
      stack: ["React", "Ant Design", "Hooks"],
      category: "Applications"
    }
  ] satisfies ProjectHighlight[],
  skillGroups: [
    {
      title: "Frontend",
      items: ["React.js", "Next.js", "TypeScript", "Redux Toolkit", "React Query", "Storybook", "Vite"]
    },
    {
      title: "Styling",
      items: ["Tailwind CSS", "Material UI", "Bootstrap", "SCSS", "LESS", "Figma"]
    },
    {
      title: "Backend",
      items: ["Node.js", "Express.js", "REST APIs", "GraphQL", "MongoDB", "JWT", "Microservices"]
    },
    {
      title: "Cloud",
      items: ["AWS Lambda", "API Gateway", "S3", "SQS", "Cognito", "CloudFormation", "Docker"]
    }
  ] satisfies SkillGroup[],
  achievements: [
    "Received 5+ Spot Awards at Infosys for exceptional performance and high-quality delivery.",
    "Recognized multiple times as Best Performer for quarterly and monthly contributions.",
    "Promoted from Associate Consultant to Senior Associate Consultant for technical leadership and impact.",
    "Led frontend architecture and mentored a team of 8 developers on a high-visibility trading platform."
  ],
  education: [
    {
      degree: "Bachelor of Engineering - Information Technology",
      school: "Acropolis Institute of Technology and Research (RGPV)",
      duration: "2016 - 2020",
      score: "CGPA: 7.68 / 10"
    }
  ],
  blogs: [
    {
      title: "Design Systems for Large Product Teams",
      excerpt: "How scalable UI foundations reduce friction while improving consistency across delivery teams.",
      meta: "Design • Mar 12, 2026",
      accent: "accent-pink"
    },
    {
      title: "Shipping Better Trading Interfaces",
      excerpt: "Patterns for balancing clarity, density, and performance in enterprise trading products.",
      meta: "Product • Feb 08, 2026",
      accent: "accent-orange"
    },
    {
      title: "Performance Work That Users Notice",
      excerpt: "Practical frontend optimization strategies that improve speed without hurting maintainability.",
      meta: "Engineering • Jan 28, 2026",
      accent: "accent-blue"
    },
    {
      title: "Leading Frontend Delivery at Scale",
      excerpt: "Notes on architecture, code quality, and mentoring in high-visibility product teams.",
      meta: "Leadership • Jan 10, 2026",
      accent: "accent-light"
    }
  ] satisfies BlogItem[],
  languages: ["English", "Hindi"]
};
