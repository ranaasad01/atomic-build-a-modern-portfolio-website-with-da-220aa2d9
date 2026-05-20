export const personalInfo = {
  name: "Alex Rivera",
  title: "Full-Stack Developer & UI Engineer",
  tagline: "I craft beautiful, performant web experiences that users love.",
  bio: "I'm a passionate full-stack developer with 5+ years of experience building scalable web applications. I specialize in React, Next.js, and Node.js, with a deep love for clean code, thoughtful UX, and pixel-perfect design. When I'm not coding, you'll find me contributing to open source, writing technical articles, or exploring the latest in web performance.",
  bioShort: "Full-stack developer specializing in React & Node.js. Building beautiful, performant web experiences.",
  location: "San Francisco, CA",
  email: "alex@alexrivera.dev",
  github: "https://github.com/alexrivera",
  linkedin: "https://linkedin.com/in/alexrivera",
  twitter: "https://twitter.com/alexrivera",
  avatar: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/React_Logo_SVG.svg/1280px-React_Logo_SVG.svg.png",
  resumeUrl: "#",
};

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 92 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 93 },
      { name: "Framer Motion", level: 82 },
      { name: "Vue.js", level: 75 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", level: 88 },
      { name: "Express", level: 85 },
      { name: "PostgreSQL", level: 80 },
      { name: "MongoDB", level: 78 },
      { name: "GraphQL", level: 76 },
      { name: "Redis", level: 70 },
    ],
  },
  {
    category: "DevOps & Tools",
    items: [
      { name: "Docker", level: 78 },
      { name: "AWS", level: 72 },
      { name: "Git", level: 95 },
      { name: "CI/CD", level: 75 },
      { name: "Vercel", level: 90 },
      { name: "Linux", level: 80 },
    ],
  },
  {
    category: "Design",
    items: [
      { name: "Figma", level: 82 },
      { name: "UI/UX", level: 78 },
      { name: "Design Systems", level: 80 },
      { name: "Accessibility", level: 85 },
    ],
  },
];

export const projects = [
  {
    slug: "nexus-dashboard",
    title: "Nexus Dashboard",
    description:
      "A real-time analytics dashboard for SaaS businesses. Features live data visualization, team collaboration tools, and AI-powered insights. Built with Next.js, Prisma, and WebSockets.",
    longDescription:
      "Nexus Dashboard is a comprehensive analytics platform designed for modern SaaS businesses. It provides real-time data visualization with interactive charts, team collaboration features, and AI-powered insights that help businesses make data-driven decisions. The platform handles millions of events per day with sub-second query performance thanks to a carefully optimized PostgreSQL schema and Redis caching layer.",
    image: "https://cdn.dribbble.com/userupload/13144156/file/original-68bc41ace00369069250433c2abcdc60.png?resize=752x&vertical=center",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "WebSockets", "Recharts"],
    liveUrl: "https://nexus-demo.vercel.app",
    githubUrl: "https://github.com/alexrivera/nexus-dashboard",
    featured: true,
    year: "2024",
    role: "Lead Developer",
    challenges: "Optimizing real-time data delivery for thousands of concurrent users while maintaining sub-100ms query times required careful database indexing and a custom WebSocket event batching system.",
    outcomes: "Reduced client reporting time by 60%, onboarded 200+ beta users in the first month, and achieved 99.9% uptime.",
  },
  {
    slug: "shopflow",
    title: "ShopFlow",
    description:
      "A headless e-commerce platform with a blazing-fast storefront, inventory management, and Stripe-powered checkout. Supports multi-currency and internationalization.",
    longDescription:
      "ShopFlow is a modern headless e-commerce solution that decouples the frontend storefront from the backend commerce engine. The storefront achieves perfect Lighthouse scores through aggressive static generation and edge caching. The admin panel provides real-time inventory management, order tracking, and customer analytics.",
    image: "https://i.ytimg.com/vi/3l8Lob4ysI0/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAipw8-fUvpCtmZ2pxiyBhtsMcm3w",
    tags: ["Next.js", "Stripe", "Sanity CMS", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://shopflow-demo.vercel.app",
    githubUrl: "https://github.com/alexrivera/shopflow",
    featured: true,
    year: "2024",
    role: "Full-Stack Developer",
    challenges: "Implementing a seamless multi-currency checkout experience while keeping the storefront statically generated required a hybrid rendering strategy with on-demand ISR.",
    outcomes: "Achieved 98/100 Lighthouse performance score, 40% faster checkout conversion compared to the client's previous platform.",
  },
  {
    slug: "codeflow-ai",
    title: "CodeFlow AI",
    description:
      "An AI-powered code review tool that integrates with GitHub PRs. Uses GPT-4 to provide contextual suggestions, security audits, and performance recommendations.",
    longDescription:
      "CodeFlow AI is a developer productivity tool that brings AI-powered code review directly into the GitHub pull request workflow. It analyzes code changes for bugs, security vulnerabilities, performance issues, and style inconsistencies, providing actionable suggestions with code examples.",
    image: "https://cdn.prod.website-files.com/642adcaf364024654c71df23/6895bc3349143e10f7fa28d7_aikido.jpg",
    tags: ["Node.js", "OpenAI API", "GitHub API", "React", "PostgreSQL"],
    liveUrl: "https://codeflow-ai.dev",
    githubUrl: "https://github.com/alexrivera/codeflow-ai",
    featured: false,
    year: "2023",
    role: "Creator & Maintainer",
    challenges: "Keeping AI review latency under 30 seconds for large PRs required streaming responses and smart chunking of diff content.",
    outcomes: "500+ GitHub stars, used by 50+ development teams, reduced code review cycles by an average of 35%.",
  },
  {
    slug: "devlog",
    title: "DevLog",
    description:
      "A minimalist developer blogging platform with MDX support, syntax highlighting, and a built-in newsletter system. Optimized for SEO and reading experience.",
    longDescription:
      "DevLog is a purpose-built blogging platform for developers who want to share their knowledge without the overhead of complex CMS systems. It supports MDX for rich interactive content, has beautiful syntax highlighting for 100+ languages, and includes a built-in newsletter system powered by Resend.",
    image: "https://storage.ghost.io/c/c4/89/c489207e-64c3-4ea1-903e-cf09bf0bc453/content/images/2022/08/silvrback-screenshot.jpg",
    tags: ["Next.js", "MDX", "Tailwind CSS", "Resend", "Vercel"],
    liveUrl: "https://devlog-demo.vercel.app",
    githubUrl: "https://github.com/alexrivera/devlog",
    featured: false,
    year: "2023",
    role: "Developer",
    challenges: "Building a custom MDX pipeline that supports interactive React components within blog posts while maintaining static generation.",
    outcomes: "Open-sourced with 300+ GitHub stars, used by 100+ developers as their personal blog platform.",
  },
  {
    slug: "taskflow",
    title: "TaskFlow",
    description:
      "A Kanban-style project management app with drag-and-drop, real-time collaboration, and time tracking. Built for remote teams.",
    longDescription:
      "TaskFlow is a modern project management tool that combines the simplicity of Kanban boards with powerful collaboration features. Teams can manage projects, track time, set deadlines, and communicate in real-time — all in one place.",
    image: "https://static.kanbantool.com/home/kanban-software.png",
    tags: ["React", "Node.js", "Socket.io", "MongoDB", "Redis"],
    liveUrl: "https://taskflow-app.vercel.app",
    githubUrl: "https://github.com/alexrivera/taskflow",
    featured: false,
    year: "2023",
    role: "Full-Stack Developer",
    challenges: "Implementing conflict-free real-time drag-and-drop across multiple users required a custom CRDT-inspired state synchronization approach.",
    outcomes: "Adopted by 3 startups as their primary project management tool, handling 10,000+ tasks per month.",
  },
  {
    slug: "weatherly",
    title: "Weatherly",
    description:
      "A beautiful weather app with hourly forecasts, radar maps, and severe weather alerts. Features stunning animated weather visualizations.",
    longDescription:
      "Weatherly reimagines the weather app experience with stunning animated visualizations that reflect current conditions, detailed hourly and 10-day forecasts, interactive radar maps, and intelligent severe weather alerts.",
    image: "https://cdn.dribbble.com/userupload/28234057/file/original-a9330ed91913b2a3cb8c69a391564bc8.gif",
    tags: ["React", "TypeScript", "Canvas API", "OpenWeather API", "PWA"],
    liveUrl: "https://weatherly-app.vercel.app",
    githubUrl: "https://github.com/alexrivera/weatherly",
    featured: false,
    year: "2022",
    role: "Developer & Designer",
    challenges: "Creating smooth, performant weather animations using the Canvas API that work across all devices and screen sizes.",
    outcomes: "10,000+ monthly active users, featured in Product Hunt's top 10 for the week of launch.",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
