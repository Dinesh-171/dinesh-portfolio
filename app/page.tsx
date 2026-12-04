import NavBar from "@/components/NavBar";
import {
  Button,
  Container,
  ProjectCard,
  SectionHeading,
} from "@/components/ui";
import Link from "next/link";

// ─── Data ────────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    title: "Multi-Tenant HRMS Platform",
    subtitle: "Human Resource Management System",
    role: "Frontend Developer",
    company: "Neural IT Pvt Ltd",
    period: "June 2026 – Present",
    framework: "React.js",
    statusLabel: "Professional Project",
    description:
      "Contributing to the development of a multi-tenant HRMS platform supporting enterprise personnel workflows, real-time application updates, and AI-powered workflow automations.",
    contributions: [
      "Contributing to the development of a multi-tenant HRMS platform using React.js.",
      "Implementing WebSocket-based functionality for real-time application updates.",
      "Exploring and integrating AI-powered features to enhance application capabilities.",
      "Integrated REST APIs and explored LLM-based AI features to improve application workflows.",
      "Participated in code reviews, pull request, sprint planning and CI/CD workflows.",
    ],
    technologies: [
      "React.js",
      "WebSockets",
      "AI Integration",
      "LLM",
      "REST APIs",
      "CI/CD",
    ],
  },
  {
    title: "Revenue Intelligence Platform",
    subtitle: "Analytics & Sales Intelligence Platform",
    role: "Software Developer",
    company: "Tech Sierra Pvt Ltd",
    period: "June 2025 – May 2026",
    framework: "Next.js",
    statusLabel: "Professional Project",
    description:
      "Contributed to the development of a SaaS revenue intelligence platform delivering sales pipeline metrics and analytics dashboards for business teams.",
    contributions: [
      "Contributed to the development of a Revenue Intelligence Platform using Next.js and TypeScript.",
      "Developed responsive dashboards, navigations and reusable UI components.",
      "Integrated RESTful APIs using TanStack Query for efficient data fetching and state management.",
      "Implemented authentication and protected application workflows using Clerk authentication.",
      "Managed source code using GitHub and supported application deployments through Cloudflare.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "Clerk",
      "Cloudflare",
      "GitHub",
    ],
  },
] as const;

const SKILL_CATEGORIES = [
  {
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Java"],
  },
  {
    title: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "REST API Development & Integration",
    ],
  },
  {
    title: "AI",
    skills: ["Prompt Engineering", "AI Integration", "LLM"],
  },
  {
    title: "State Management",
    skills: ["Redux Toolkit", "Context API", "TanStack Query", "Hooks"],
  },
  {
    title: "Authentication",
    skills: ["Clerk", "JWT", "OAuth"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL", "PostgreSQL", "SQL", "Redis"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Postman", "Docker", "CI/CD", "AWS"],
  },
  {
    title: "Practices",
    skills: [
      "Pull Requests",
      "Reusable Components",
      "Performance Optimization",
      "Debugging",
      "Code Reviews",
    ],
  },
] as const;

const EXPERIENCES = [
  {
    role: "Frontend Developer",
    company: "Neural IT Pvt Ltd",
    period: "June 2026 – Present",
    project: "Multi-Tenant HRMS Platform",
    framework: "React.js",
    isCurrent: true,
    responsibilities: [
      "Contributing to the development of a multi-tenant HRMS platform using React.js.",
      "Implementing WebSocket-based functionality for real-time application updates.",
      "Exploring and integrating AI-powered features to enhance application capabilities.",
      "Integrated REST APIs and explored LLM-based AI features to improve application workflows.",
      "Participated in code reviews, pull request, sprint planning and CI/CD workflows.",
    ],
  },
  {
    role: "Software Developer",
    company: "Tech Sierra Pvt Ltd",
    period: "June 2025 – May 2026",
    project: "Revenue Intelligence Platform",
    framework: "Next.js",
    isCurrent: false,
    responsibilities: [
      "Contributed to the development of a Revenue Intelligence Platform using Next.js and TypeScript.",
      "Developed responsive dashboards, navigations and reusable UI components.",
      "Integrated RESTful APIs using TanStack Query for efficient data fetching and state management.",
      "Implemented authentication and protected application workflows using Clerk authentication.",
      "Managed source code using GitHub and supported application deployments through Cloudflare.",
    ],
  },
] as const;

const CERTIFICATIONS = [
  {
    title: "Node.js Backend Development",
    issuer: "Physics Wallah (PW)",
    credentialUrl:
      "https://drive.google.com/file/d/12cSUD-UiDdqbzeOTt6pIkpVuNyOqpPZx/view?usp=drivesdk",
  },
] as const;

const EDUCATION = [
  {
    degree: "Bachelor of Science (B.Sc.) in Computer Science",
    institution: "Smt. CHM College, Ulhasnagar",
    period: "2022 – 2025",
    score: "CGPA: 9.3/10",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "R.K.T College, Ulhasnagar",
    period: "2022",
    score: "Percentage: 79.33%",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Chetna English High School, Kalyan",
    period: "2020",
    score: "Percentage: 90.20%",
  },
] as const;

// ─── Inline icon helpers (no icon library needed) ─────────────────────────────

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function DocumentTextIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" x2="8" y1="13" y2="13" />
      <line x1="16" x2="8" y1="17" y2="17" />
    </svg>
  );
}

function ComponentIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  );
}

function GlobeWindowIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="M2 10h20" />
      <path d="M6 7h.01" />
      <path d="M10 7h.01" />
    </svg>
  );
}

function NetworkPlugIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m18 16 4-4-4-4" />
      <path d="m6 8-4 4 4 4" />
      <path d="m14.5 4-5 16" />
    </svg>
  );
}

function ServerStackIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="8" x="2" y="2" rx="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
    </svg>
  );
}

const SERVICES = [
  {
    title: "React UI Development",
    description:
      "Build reusable React components and responsive user interfaces.",
    icon: ComponentIcon,
  },
  {
    title: "Next.js Website Development",
    description:
      "Develop responsive, maintainable websites using Next.js and TypeScript.",
    icon: GlobeWindowIcon,
  },
  {
    title: "API Integration",
    description:
      "Integrate REST APIs and authentication services into web applications.",
    icon: NetworkPlugIcon,
  },
  {
    title: "Full-Stack Web Applications",
    description:
      "Develop frontend and backend features using React, Node.js, Express.js, and databases.",
    icon: ServerStackIcon,
  },
] as const;

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      <NavBar />

      <main id="home" className="flex flex-col">
        {/* ── Hero ── */}
        <Container as="section" aria-labelledby="hero-heading" className="py-24 sm:py-32">
          <div className="flex flex-col gap-8 max-w-2xl">
            {/* Eyebrow */}
            <span className="font-sans text-xs font-semibold uppercase tracking-widest text-mint">
              Available for new opportunities
            </span>

            {/* Name + headline */}
            <div className="flex flex-col gap-3">
              <h1
                id="hero-heading"
                className="font-heading text-4xl font-bold leading-tight text-text-primary sm:text-5xl lg:text-6xl"
              >
                Dinesh Padhi
              </h1>
              <p className="font-heading text-xl font-medium text-text-secondary sm:text-2xl">
                Software Developer{" "}
                <span className="text-mint">|</span>{" "}
                Full Stack Developer
              </p>
            </div>

            {/* Introduction */}
            <p className="font-sans text-base leading-relaxed text-text-secondary sm:text-lg max-w-xl">
              Software Developer experienced in building scalable web applications using React.js, Next.js, TypeScript, and Node.js. Skilled in full-stack development, REST API integration, authentication, database management, real-time features, and AI integration. Focused on writing clean, maintainable code and delivering high-performance software solutions.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <Button href="#projects">View Projects</Button>
              <Button
                href="/Dinesh_Padhi_Resume.pdf"
                external
                variant="secondary"
              >
                <DocumentTextIcon />
                Resume
              </Button>
              <Button
                href="https://github.com/Dinesh-171"
                external
                variant="secondary"
              >
                <GitHubIcon />
                GitHub
              </Button>
              <Button
                href="https://www.linkedin.com/in/dineshpadhi17/"
                external
                variant="secondary"
              >
                <LinkedInIcon />
                LinkedIn
              </Button>
            </div>
          </div>
        </Container>

        {/* Thin divider */}
        <div aria-hidden="true" className="w-full border-t border-white/[0.05]" />

        {/* ── Featured Projects ── */}
        <Container
          as="section"
          id="projects"
          className="py-20 sm:py-28"
        >
          <div className="flex flex-col gap-12">
            <SectionHeading
              eyebrow="Work"
              heading="Featured Projects"
              description="Selected contributions from professional engagements where I owned core frontend and full-stack features."
            />

            <div className="grid gap-8 lg:grid-cols-2">
              {PROJECTS.map((project) => (
                <ProjectCard key={project.title} {...project} />
              ))}
            </div>
          </div>
        </Container>

        <div aria-hidden="true" className="w-full border-t border-white/[0.05]" />

        {/* ── Skills & Experience ── */}
        <Container
          as="section"
          className="py-20 sm:py-28"
        >
          <div className="flex flex-col gap-16 sm:gap-20">
            {/* Experience Sub-section */}
            <div id="experience" className="scroll-mt-24 flex flex-col gap-10">
              <SectionHeading
                eyebrow="Experience"
                heading="Professional Experience"
                description="My career journey developing responsive user interfaces and backend integrations in agile software teams."
              />

              <div className="relative ml-2 sm:ml-4 flex flex-col gap-8 border-l border-white/[0.1] pl-6 sm:pl-8">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.company} className="relative">
                    {/* Timeline indicator node */}
                    <span
                      className={`absolute -left-[31px] sm:-left-[39px] top-1.5 h-3 w-3 rounded-full border-2 border-bg ${
                        exp.isCurrent
                          ? "bg-mint ring-4 ring-mint/20"
                          : "bg-text-secondary/60"
                      }`}
                      aria-hidden="true"
                    />

                    <article className="rounded-xl border border-white/[0.08] bg-surface p-6 sm:p-7 transition-all duration-200 hover:border-mint/30 hover:bg-[#161c28]">
                      {/* Role, Company, Period header */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-white/[0.06] pb-4">
                        <div>
                          <h3 className="font-heading text-lg sm:text-xl font-semibold text-text-primary">
                            {exp.role}
                          </h3>
                          <p className="font-sans text-sm font-medium text-mint">
                            {exp.company}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {exp.isCurrent && (
                            <span className="rounded-full border border-mint/30 bg-mint/10 px-2.5 py-0.5 font-mono text-xs font-medium text-mint">
                              Current
                            </span>
                          )}
                          <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-text-secondary">
                            {exp.period}
                          </span>
                        </div>
                      </div>

                      {/* Associated Project & Core Framework */}
                      <div className="flex flex-wrap items-center gap-2 pt-3 pb-4 text-xs font-mono text-text-secondary">
                        <span className="font-medium text-text-primary">Project:</span>
                        <span>{exp.project}</span>
                        <span className="text-white/20" aria-hidden="true">•</span>
                        <span className="rounded border border-mint/30 bg-mint/10 px-2 py-0.5 text-mint">
                          {exp.framework}
                        </span>
                      </div>

                      {/* Responsibilities */}
                      <ul
                        className="flex flex-col gap-2 text-sm text-text-secondary"
                        role="list"
                      >
                        {exp.responsibilities.map((resp, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint/70"
                              aria-hidden="true"
                            />
                            <span className="leading-relaxed">{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            {/* Section separator */}
            <div aria-hidden="true" className="w-full border-t border-white/[0.06]" />

            {/* Technical Skills Sub-section */}
            <div id="skills" className="scroll-mt-24 flex flex-col gap-10">
              <SectionHeading
                eyebrow="Skills"
                heading="Technical Skills"
                description="Core languages, libraries, databases, and engineering workflows categorized for clarity."
              />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SKILL_CATEGORIES.map((category) => (
                  <div
                    key={category.title}
                    className="flex flex-col gap-4 rounded-xl border border-white/[0.08] bg-surface p-6 transition-all duration-200 hover:border-mint/30 hover:bg-[#161c28]"
                  >
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                      <h3 className="font-heading text-base font-semibold text-text-primary">
                        {category.title}
                      </h3>
                      <span className="font-mono text-xs text-text-secondary/60">
                        {category.skills.length}
                      </span>
                    </div>

                    <ul
                      className="flex flex-wrap gap-2"
                      role="list"
                      aria-label={`${category.title} skills`}
                    >
                      {category.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded border border-white/[0.08] bg-bg/70 px-2.5 py-1 font-mono text-xs text-text-secondary transition-colors hover:border-mint/30 hover:text-text-primary"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>

        <div aria-hidden="true" className="w-full border-t border-white/[0.05]" />

        {/* ── Services ── */}
        <Container
          as="section"
          id="services"
          className="py-20 sm:py-28"
        >
          <div className="flex flex-col gap-12 sm:gap-14">
            <SectionHeading
              eyebrow="Services"
              heading="What I Offer"
              description="Focused development services specializing in modern React interfaces, Next.js web applications, and end-to-end full-stack solutions."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <article
                    key={service.title}
                    className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-surface p-6 sm:p-7 transition-all duration-200 hover:border-mint/30 hover:bg-[#161c28]"
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-mint/20 bg-mint/10 text-mint transition-colors group-hover:border-mint/40 group-hover:bg-mint/15">
                        <Icon />
                      </div>
                      <h3 className="font-heading text-lg font-semibold tracking-tight text-text-primary">
                        {service.title}
                      </h3>
                      <p className="font-sans text-sm leading-relaxed text-text-secondary">
                        {service.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Working Contact CTA linking to verified #contact */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-xl border border-white/[0.06] bg-surface/50 p-6 sm:p-8">
              <div className="flex flex-col gap-1.5 max-w-lg">
                <h4 className="font-heading text-base sm:text-lg font-semibold text-text-primary">
                  Have a project in mind?
                </h4>
                <p className="font-sans text-sm text-text-secondary">
                  Let&apos;s discuss your requirements and how I can help bring your web application to life.
                </p>
              </div>
              <Button href="#contact">
                Contact Me
              </Button>
            </div>
          </div>
        </Container>

        <div aria-hidden="true" className="w-full border-t border-white/[0.05]" />

        {/* ── About Me ── */}
        <Container
          as="section"
          id="about"
          className="py-20 sm:py-28"
        >
          <div className="flex flex-col gap-12 sm:gap-14">
            <SectionHeading
              eyebrow="About"
              heading="About Me"
              description="A brief background on my journey, engineering focus, and approach to software development."
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Narrative column */}
              <div className="lg:col-span-7 flex flex-col gap-5 text-sm sm:text-base leading-relaxed text-text-secondary">
                <p>
                  Software Developer experienced in building scalable web applications using{" "}
                  <span className="text-text-primary font-medium">React.js</span>,{" "}
                  <span className="text-text-primary font-medium">Next.js</span>,{" "}
                  <span className="text-text-primary font-medium">TypeScript</span>, and{" "}
                  <span className="text-text-primary font-medium">Node.js</span>. Throughout my work,
                  I have contributed to production applications including a{" "}
                  <span className="text-text-primary font-medium">Multi-Tenant HRMS Platform</span> and a{" "}
                  <span className="text-text-primary font-medium">Revenue Intelligence Platform</span>.
                </p>

                <p>
                  Skilled in full-stack development, REST API integration, authentication, database
                  management, real-time features, and AI integration. My day-to-day engineering includes
                  developing responsive UI components, managing application data with asynchronous
                  data fetching, and implementing WebSocket connections and LLM APIs for automated, real-time workflows.
                </p>

                <p>
                  Focused on writing clean, maintainable code and delivering high-performance software
                  solutions through code reviews, pull requests, sprint planning, and CI/CD workflows.
                </p>

                {/* Core focus pills */}
                <div className="mt-2 flex flex-wrap gap-2 pt-2">
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-text-secondary">
                    Modular UI Architecture
                  </span>
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-text-secondary">
                    Clean Code &amp; Code Reviews
                  </span>
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-text-secondary">
                    Agile Collaboration
                  </span>
                </div>
              </div>

              {/* Highlights column */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6 transition-all duration-200 hover:border-mint/30 hover:bg-[#161c28]">
                  <div className="flex items-center justify-between pb-2">
                    <span className="font-heading text-xl sm:text-2xl font-bold text-mint">
                      Enterprise &amp; SaaS
                    </span>
                    <span className="h-2 w-2 rounded-full bg-mint" aria-hidden="true" />
                  </div>
                  <h4 className="font-heading text-base font-semibold text-text-primary">
                    Professional Experience
                  </h4>
                  <p className="mt-1 font-sans text-xs sm:text-sm text-text-secondary">
                    Hands-on software development across enterprise and SaaS web applications.
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6 transition-all duration-200 hover:border-mint/30 hover:bg-[#161c28]">
                  <div className="flex items-center justify-between pb-2">
                    <span className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
                      React &amp; Next.js
                    </span>
                    <span className="h-2 w-2 rounded-full bg-mint/60" aria-hidden="true" />
                  </div>
                  <h4 className="font-heading text-base font-semibold text-text-primary">
                    Core Technology Focus
                  </h4>
                  <p className="mt-1 font-sans text-xs sm:text-sm text-text-secondary">
                    Modern frontend architecture, custom hooks, and server-rendered applications.
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6 transition-all duration-200 hover:border-mint/30 hover:bg-[#161c28]">
                  <div className="flex items-center justify-between pb-2">
                    <span className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
                      Frontend &amp; Full Stack
                    </span>
                    <span className="h-2 w-2 rounded-full bg-violet" aria-hidden="true" />
                  </div>
                  <h4 className="font-heading text-base font-semibold text-text-primary">
                    Engineering Scope
                  </h4>
                  <p className="mt-1 font-sans text-xs sm:text-sm text-text-secondary">
                    Responsive user interfaces backed by Node.js, Express, and database integrations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>

        <div aria-hidden="true" className="w-full border-t border-white/[0.05]" />

        {/* Thin divider */}
        <div aria-hidden="true" className="w-full border-t border-white/[0.05]" />

        {/* ── Certifications ── */}
        <Container
          as="section"
          id="certifications"
          className="scroll-mt-20 py-20 sm:py-28"
        >
          <div className="flex flex-col gap-12 sm:gap-14">
            <SectionHeading
              eyebrow="Certifications"
              heading="Certifications"
              description="Professional certifications and credentials demonstrating backend and full-stack capabilities."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CERTIFICATIONS.map((cert) => (
                <article
                  key={cert.title}
                  className="flex flex-col justify-between gap-6 rounded-xl border border-white/[0.08] bg-surface p-6 sm:p-7 transition-all duration-200 hover:border-mint/30 hover:bg-[#161c28]"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                      <span className="rounded border border-mint/30 bg-mint/10 px-2.5 py-0.5 font-mono text-xs font-medium text-mint">
                        Verified Credential
                      </span>
                      <span className="font-mono text-xs text-text-secondary">
                        PW
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-text-primary">
                      {cert.title}
                    </h3>
                    <p className="font-sans text-sm text-text-secondary">
                      {cert.issuer}
                    </p>
                  </div>

                  <div>
                    <Button
                      href={cert.credentialUrl}
                      external
                      variant="secondary"
                      className="w-full text-xs py-2"
                    >
                      View Certificate
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>

        {/* ── Education ── */}
        <Container
          as="section"
          id="education"
          className="scroll-mt-20 py-20 sm:py-28"
        >
          <div className="flex flex-col gap-12 sm:gap-14">
            <SectionHeading
              eyebrow="Education"
              heading="Education"
              description="Academic qualifications and credentials in Computer Science."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.degree}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-white/[0.08] bg-surface p-6 sm:p-7 transition-all duration-200 hover:border-mint/30 hover:bg-[#161c28]"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                      <span className="rounded border border-mint/30 bg-mint/10 px-2.5 py-0.5 font-mono text-xs font-medium text-mint">
                        {edu.score}
                      </span>
                      <span className="font-mono text-xs text-text-secondary">
                        {edu.period}
                      </span>
                    </div>
                    <h3 className="font-heading text-base sm:text-lg font-semibold text-text-primary">
                      {edu.degree}
                    </h3>
                    <p className="font-sans text-sm text-text-secondary">
                      {edu.institution}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>

        <div aria-hidden="true" className="w-full border-t border-white/[0.05]" />

        {/* ── Contact ── */}
        <Container
          as="section"
          id="contact"
          className="py-20 sm:py-28"
        >
          <div className="flex flex-col gap-10 max-w-xl">
            <SectionHeading
              eyebrow="Contact"
              heading="Let's work together"
              description="I'm open to frontend and full-stack roles. Feel free to reach out by email or connect on LinkedIn."
            />

            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Button href="mailto:dineshpadhi16@gmail.com">
                <MailIcon />
                Send an email
              </Button>
              <Button
                href="https://www.linkedin.com/in/dineshpadhi17/"
                external
                variant="secondary"
              >
                <LinkedInIcon />
                LinkedIn
              </Button>
              <Button
                href="https://github.com/Dinesh-171"
                external
                variant="secondary"
              >
                <GitHubIcon />
                GitHub
              </Button>
            </div>

            {/* Location & phone */}
            <div className="flex flex-wrap items-center gap-6 pt-1 font-mono text-sm text-text-secondary">
              <span className="flex items-center gap-2">
                <svg
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-mint"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Kalyan, Maharashtra
              </span>
              <a
                href="tel:+919321756195"
                className="flex items-center gap-2 transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint rounded"
              >
                <svg
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-mint"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                (+91) 9321756195
              </a>
            </div>

            {/* Plain-text email for screen readers and copy-paste */}
            <p className="font-mono text-sm text-text-secondary">
              <Link
                href="mailto:dineshpadhi16@gmail.com"
                className="text-mint underline underline-offset-4 decoration-mint/40 hover:decoration-mint transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded"
              >
                dineshpadhi16@gmail.com
              </Link>
            </p>
          </div>
        </Container>
      </main>

      {/* ── Footer ── */}
      <footer className="w-full border-t border-white/[0.06]">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
          <p className="font-sans text-xs text-text-secondary">
            © 2026 Dinesh Padhi. Built with Next.js &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="https://github.com/Dinesh-171"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded"
            >
              <GitHubIcon />
            </Link>
            <Link
              href="https://www.linkedin.com/in/dineshpadhi17/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded"
            >
              <LinkedInIcon />
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
