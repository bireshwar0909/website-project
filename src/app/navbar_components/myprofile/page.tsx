"use client";

import { useEffect, useMemo, useState } from "react";
import Navbar from "@/helping_components/NavBar"; // Change to "@/components/Navbar" if moved

// ==========================================
// 1. Your Profile Variables (edit these)
// ==========================================
const PROFILE_PHOTO_PATH = "/images/profile.png"; // Place your image in public/images/profile.png
const RESUME_PATH = "/resume/resume.pdf"; // Place your PDF in public/resume/resume.pdf
const PROFILE_NAME = "Bireshwar Deb";
const PROFILE_ROLE = "Full-Stack, AI Engineer / Applied LLM Engineer";
const GITHUB_URL = "https://github.com/bireshwar0909";
const LINKEDIN_URL = "https://www.linkedin.com/in/bireshwar-deb-8147221b6";

// ==========================================
// 2. Structured Data (All 7 Phases / 30 Courses)
// ==========================================
interface Course {
  id: string;
  title: string;
  tag: string;
  description: string;
}

interface Phase {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  summary: string;
  pillar: "cs" | "build" | "cloud" | "ai";
  courses: Course[];
}

interface ExperienceItem {
  _id: string;
  role: string;
  company: string;
  type?: string;
  period: string;
  duration?: string;
  location?: string;
  mode?: string;
  description: string;
  skills: string[];
  attachmentLabel?: string;
  attachmentUrl?: string;
}

const PILLARS = [
  {
    id: "cs",
    label: "Computer Science",
    detail: "C, Java, Python, Data Structures & Algorithms",
    phases: ["phase-1"],
  },
  {
    id: "build",
    label: "Web & Mobile",
    detail: "React, Angular, Node.js, Django, MySQL, MongoDB, Flutter, Kotlin, Swift",
    phases: ["phase-2", "phase-3", "phase-4"],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    detail: "Linux, Docker, Kubernetes, GitLab CI/CD",
    phases: ["phase-5", "phase-7"],
  },
  {
    id: "ai",
    label: "AI & Agents",
    detail: "Data Science, ML, Deep Learning, PyTorch, LLMs, Agentic AI",
    phases: ["phase-6"],
  },
] as const;

const PHASES: Phase[] = [
  {
    id: "phase-1",
    number: "01",
    shortTitle: "Foundation",
    title: "Phase 1: The Foundation — How Computers Think & Solve Problems",
    summary:
      "Before building big applications, every strong engineer must master the fundamentals of programming, memory, and problem-solving. These courses gave me that bedrock.",
    pillar: "cs",
    courses: [
      {
        id: "c-prog",
        title: "C Programming For Beginners",
        tag: "Low-Level",
        description:
          "This is where software meets hardware. C is one of the oldest and most important programming languages in the world—operating systems like Windows, Linux, and macOS are built with it. Learning C taught me how computers actually manage memory, process instructions, and execute code at the lowest level.",
      },
      {
        id: "java-dev",
        title: "Java: The Complete Java Developer Course",
        tag: "OOP",
        description:
          "Java powers massive banking systems, enterprise software, and millions of corporate backends worldwide. This course taught me object-oriented programming—how to organize large, complex programs into clean, reusable, and secure building blocks.",
      },
      {
        id: "dsa-java",
        title: "Data Structures and Algorithms: Deep Dive Using Java",
        tag: "DSA",
        description:
          "This is one of the most challenging and respected subjects in computer science. It focuses on efficiency—how to make a program process millions of records in a fraction of a second instead of crashing or slowing down. These are the exact problem-solving skills tested in technical interviews at top global tech companies.",
      },
      {
        id: "python-100",
        title: "100 Days of Code: The Complete Python Pro Bootcamp",
        tag: "Python",
        description:
          "Python is the world's most versatile programming language, especially dominant in automation and Artificial Intelligence. Through 100 daily projects, I built practical tools, automated tasks, worked with data, and gained deep fluency in writing clean Python code.",
      },
      {
        id: "git-github",
        title: "The Git & GitHub Bootcamp",
        tag: "Version Control",
        description:
          "In the real world, teams of hundreds of engineers work on the same codebase at the same time. Git and GitHub are the industry-standard version control tools that allow developers to track every change, collaborate safely without breaking each other's work, and manage professional software releases.",
      },
    ],
  },
  {
    id: "phase-2",
    number: "02",
    shortTitle: "Full-Stack Web",
    title: "Phase 2: Full-Stack Web Development — Building Complete Websites & Platforms",
    summary:
      "Once you know how to code, the next step is building software that millions of people can open in their web browsers—from the visual design on the screen to the hidden logic running on servers.",
    pillar: "build",
    courses: [
      {
        id: "web-dev-bootcamp",
        title: "The Web Developer Bootcamp",
        tag: "HTML/CSS/JS",
        description:
          "This course gave me the complete foundation of how the internet works—HTML for structure, CSS for design, JavaScript for interactivity, and how browsers communicate with servers.",
      },
      {
        id: "adv-web-dev",
        title: "The Advanced Web Developer Bootcamp",
        tag: "Frontend",
        description:
          "Building on the basics, this pushed my skills further into modern front-end development, responsive layouts, animations, and complex browser workflows.",
      },
      {
        id: "react-redux",
        title: "React – The Complete Guide (incl. Redux)",
        tag: "React",
        description:
          "React is the most popular front-end library in the world, created by Meta (Facebook) and used by companies like Netflix, Airbnb, and Uber. I learned how to build fast, dynamic, app-like websites that update instantly without reloading the page.",
      },
      {
        id: "angular-guide",
        title: "The Complete Guide to Angular",
        tag: "Angular",
        description:
          "Angular is Google's enterprise web framework. Learning it gave me versatility, as many large corporate organizations and banks rely on Angular for their internal and customer-facing portals.",
      },
      {
        id: "nodejs-guide",
        title: "NodeJS – The Complete Guide",
        tag: "Backend",
        description:
          "Here I moved to the backend—the invisible engine of a website. With Node.js, I learned how to build fast servers, handle user logins and security, process payments, and create APIs that connect websites and mobile apps to data.",
      },
      {
        id: "mern-guide",
        title: "React, NodeJS, Express & MongoDB – The MERN Fullstack Guide",
        tag: "MERN",
        description:
          "This tied everything together into one complete, modern technology stack (MERN). Using it, I can independently design, code, and launch an entire web application from start to finish.",
      },
      {
        id: "django-drf",
        title: "Django & DRF Project (E-commerce)",
        tag: "Django",
        description:
          "To become strong in Python web development as well, I completed a real-world e-commerce project using Django and Django REST Framework—building product catalogs, shopping carts, APIs, and order management systems similar to Amazon or Flipkart.",
      },
    ],
  },
  {
    id: "phase-3",
    number: "03",
    shortTitle: "Databases",
    title: "Phase 3: Databases — Storing and Managing Information",
    summary:
      "Every app—whether it's a bank, a hospital system, or a social network—needs a safe, fast way to store millions of pieces of data.",
    pillar: "build",
    courses: [
      {
        id: "mysql-bootcamp",
        title: "The Ultimate MySQL Bootcamp: Go from SQL Beginner to Expert",
        tag: "SQL",
        description:
          "MySQL is a classic relational database used globally for structured data like financial transactions, user accounts, and inventories. I mastered SQL (Structured Query Language) to store, connect, search, and analyze large datasets accurately.",
      },
      {
        id: "mongodb-guide",
        title: "MongoDB – The Complete Developer's Guide",
        tag: "NoSQL",
        description:
          "Modern apps also deal with fast-changing, unstructured data (like posts, chats, or product listings). MongoDB is the leading NoSQL database designed for speed and flexibility at massive scale.",
      },
    ],
  },
  {
    id: "phase-4",
    number: "04",
    shortTitle: "Mobile Apps",
    title: "Phase 4: Mobile App Development — Building for Smartphones",
    summary:
      "Today, most people experience the internet through their phones. These three courses covered every major mobile platform.",
    pillar: "build",
    courses: [
      {
        id: "flutter-dart",
        title: "Learn Flutter & Dart to Build iOS & Android Apps",
        tag: "Cross-Platform",
        description:
          "Flutter (created by Google) allows a developer to write a single codebase and launch a smooth, modern app on both Android phones and Apple iPhones simultaneously, saving companies enormous time and cost.",
      },
      {
        id: "android-kotlin",
        title: "Android Kotlin Developer",
        tag: "Android",
        description:
          "This focused on native Android development using Kotlin—Google's official language for Android—giving me direct control over device hardware, performance, and Android system features.",
      },
      {
        id: "ios-swift",
        title: "iOS & Swift – The Complete iOS App Development Bootcamp",
        tag: "iOS",
        description:
          "This covered native Apple development using Swift, allowing me to build apps specifically designed for iPhones and iPads.",
      },
    ],
  },
  {
    id: "phase-5",
    number: "05",
    shortTitle: "Cloud & DevOps",
    title: "Phase 5: Operating Systems, Cloud & DevOps — Keeping Software Running 24/7",
    summary:
      "Writing code on a personal laptop is only half the job. DevOps is the engineering discipline that takes that code, puts it on cloud servers, and keeps it running smoothly, securely, and automatically for users around the world.",
    pillar: "cloud",
    courses: [
      {
        id: "linux-training",
        title: "Complete Linux Training Course to Get Your Dream IT Job",
        tag: "Linux",
        description:
          "Almost all major cloud servers and supercomputers in the world run on Linux. I learned Linux system administration, security permissions, networking, and command-line control.",
      },
      {
        id: "docker-mastery",
        title: "Docker Mastery",
        tag: "Containers",
        description:
          'Docker solves one of the biggest headaches in software engineering: "It works on my computer, why doesn\'t it work on the server?" It lets me package an app with everything it needs into a lightweight container that runs identically anywhere in the world.',
      },
      {
        id: "kubernetes-devops",
        title: "Learn DevOps: The Complete Kubernetes Course",
        tag: "Kubernetes",
        description:
          "When a company like Swiggy, Amazon, or Netflix has thousands of Docker containers running at once, they use Kubernetes to manage them. I learned how to automatically scale apps up during heavy traffic and automatically restart them if a server fails.",
      },
      {
        id: "gitlab-ci",
        title: "GitLab CI Pipelines: CI/CD and DevOps for Beginners",
        tag: "CI/CD",
        description:
          "I learned how to automate the software release process—so whenever new code is written, automated systems test it for bugs and deploy it to live servers safely without manual errors.",
      },
    ],
  },
  {
    id: "phase-6",
    number: "06",
    shortTitle: "AI & ML",
    title: "Phase 6: Data Science, Machine Learning & Artificial Intelligence",
    summary:
      "This is the most exciting and rapidly advancing frontier of technology today. These 8 courses took me from basic statistics to building modern, autonomous AI systems.",
    pillar: "ai",
    courses: [
      {
        id: "data-science-bootcamp",
        title: "The Data Science Course: Complete Data Science Bootcamp",
        tag: "Data Science",
        description:
          "I learned the mathematical and statistical foundations behind data—probability, data cleaning, visualization, and how companies turn raw numbers into smart business decisions.",
      },
      {
        id: "ml-az",
        title: "Machine Learning A-Z",
        tag: "ML",
        description:
          "I learned classic machine learning algorithms that teach computers to spot patterns in data and make predictions (such as spam detection, price forecasting, and recommendation engines).",
      },
      {
        id: "dl-az",
        title: "Deep Learning A-Z",
        tag: "Neural Nets",
        description:
          "Deep learning uses artificial neural networks loosely inspired by the human brain. This covered how computers learn to recognize images, process speech, and understand complex patterns that traditional software cannot.",
      },
      {
        id: "pytorch-dl",
        title: "PyTorch for Deep Learning",
        tag: "PyTorch",
        description:
          "PyTorch is the industry-standard deep learning framework used by top AI labs and researchers worldwide. I learned how to build, train, and evaluate neural networks hands-on using Python and PyTorch.",
      },
      {
        id: "ai-az",
        title: "Artificial Intelligence A-Z",
        tag: "RL & AI",
        description:
          "This covered broader AI principles, including reinforcement learning—where an AI learns to make optimal decisions through trial, error, and feedback (similar to how AI masters complex games or robotics).",
      },
      {
        id: "llm-eng",
        title: "LLM Engineering: Master AI and Large Language Models",
        tag: "LLMs",
        description:
          "This focuses on the exact technology powering modern AI assistants like ChatGPT and Gemini. I learned how to work with Large Language Models, connect them to custom data, and build intelligent software around them.",
      },
      {
        id: "agentic-ai",
        title: "The Complete Agentic AI Engineering Course",
        tag: "AI Agents",
        description:
          "The newest wave of AI goes beyond just chatting—AI Agents can reason, plan steps, use external tools, browse information, and complete multi-step tasks autonomously. I learned how to design and engineer these agents.",
      },
      {
        id: "genai-prod",
        title: "Generative and Agentic AI in Production",
        tag: "LLMOps",
        description:
          "Building a cool AI demo is easy; running it safely and reliably for thousands of real users is hard. This course taught me how to deploy, monitor, optimize, and maintain Generative and Agentic AI systems in real-world production environments.",
      },
    ],
  },
  {
    id: "phase-7",
    number: "07",
    shortTitle: "Emerging Tech",
    title: "Phase 7: Emerging Technology",
    summary:
      "To round out my knowledge of modern technology, I explored decentralized architecture, cryptography, and ledger mechanics.",
    pillar: "cloud",
    courses: [
      {
        id: "blockchain-az",
        title: "Build Your Own Blockchain A-Z",
        tag: "Blockchain",
        description:
          "To round out my knowledge of modern technology, I explored the decentralized architecture, cryptography, and ledger mechanics behind blockchain systems and cryptocurrencies.",
      },
    ],
  },
];

// ==========================================
// 3. Interactive Profile Page Component
// ==========================================
export default function MyProfilePage() {
  const [selectedPhaseId, setSelectedPhaseId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCourses, setExpandedCourses] = useState<Record<string, boolean>>({});
  const [resumeOpen, setResumeOpen] = useState(false);
  const [experienceOpen, setExperienceOpen] = useState(false);

  // Experience state fetched from MongoDB (/api/experience)
  const [experiences, setExperiences] = useState<ExperienceItem[]>([]);
  const [expLoading, setExpLoading] = useState(true);
  const [expError, setExpError] = useState("");

  // Fetch experiences on mount
  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        setExpLoading(true);
        const res = await fetch("/api/admin/addexperience", { cache: "no-store" });
        const data = await res.json();
        if (!res.ok) {
          setExpError(data.error || "Failed to load experience.");
          return;
        }
        setExperiences(Array.isArray(data.experiences) ? data.experiences : []);
      } catch {
        setExpError("Could not load experience.");
      } finally {
        setExpLoading(false);
      }
    };

    fetchExperiences();
  }, []);

  // Close open modals with the Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setResumeOpen(false);
        setExperienceOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Hide the navbar & lock background scrolling while a modal is open
  useEffect(() => {
    if (resumeOpen || experienceOpen) {
      document.body.classList.add("certificate-open");
      document.body.style.overflow = "hidden";
    } else {
      document.body.classList.remove("certificate-open");
      document.body.style.overflow = "";
    }

    return () => {
      document.body.classList.remove("certificate-open");
      document.body.style.overflow = "";
    };
  }, [resumeOpen, experienceOpen]);

  const totalCourses = useMemo(
    () => PHASES.reduce((sum, phase) => sum + phase.courses.length, 0),
    []
  );

  const toggleCourse = (courseId: string) => {
    setExpandedCourses((prev) => ({ ...prev, [courseId]: !prev[courseId] }));
  };

  const filteredPhases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return PHASES.filter(
      (phase) => selectedPhaseId === "all" || phase.id === selectedPhaseId
    )
      .map((phase) => {
        if (!q) return phase;
        const matchedCourses = phase.courses.filter(
          (course) =>
            course.title.toLowerCase().includes(q) ||
            course.tag.toLowerCase().includes(q) ||
            course.description.toLowerCase().includes(q)
        );
        return { ...phase, courses: matchedCourses };
      })
      .filter((phase) => phase.courses.length > 0);
  }, [selectedPhaseId, searchQuery]);

  const visibleCourseIds = useMemo(
    () => filteredPhases.flatMap((p) => p.courses.map((c) => c.id)),
    [filteredPhases]
  );

  const allExpanded =
    visibleCourseIds.length > 0 &&
    visibleCourseIds.every((id) => expandedCourses[id]);

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedCourses({});
    } else {
      const next: Record<string, boolean> = {};
      visibleCourseIds.forEach((id) => {
        next[id] = true;
      });
      setExpandedCourses(next);
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden bg-gray-100 px-4 pt-28 pb-20 transition-colors duration-200 dark:bg-zinc-900">
      {/* Shared Floating Navbar */}
      <Navbar />

      {/* Bouncing Background Shapes */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-[10%] left-[6%] h-16 w-16 animate-bounce rounded-full bg-zinc-300/70 dark:bg-zinc-700/50"
          style={{ animationDuration: "3.2s", animationDelay: "0s" }}
        />
        <div
          className="absolute top-[18%] right-[10%] h-12 w-12 animate-bounce rounded-xl bg-gray-300/80 dark:bg-zinc-800/70"
          style={{ animationDuration: "2.8s", animationDelay: "0.4s" }}
        />
        <div
          className="absolute bottom-[18%] left-[12%] h-20 w-20 animate-bounce rounded-2xl bg-zinc-200/90 dark:bg-zinc-800/60"
          style={{ animationDuration: "3.8s", animationDelay: "0.8s" }}
        />
        <div
          className="absolute right-[8%] bottom-[14%] h-14 w-14 animate-bounce rounded-full bg-gray-400/30 dark:bg-zinc-600/40"
          style={{ animationDuration: "3.0s", animationDelay: "1.2s" }}
        />
        <div
          className="absolute top-[52%] left-[4%] h-10 w-10 animate-bounce rounded-lg bg-zinc-300/60 dark:bg-zinc-700/40"
          style={{ animationDuration: "2.5s", animationDelay: "0.2s" }}
        />
        <div
          className="absolute top-[45%] right-[5%] h-24 w-24 animate-bounce rounded-full bg-gray-200/80 dark:bg-zinc-800/50"
          style={{ animationDuration: "4.2s", animationDelay: "0.6s" }}
        />
      </div>

      {/* Main Content Wrapper */}
      <div className="relative z-10 w-full max-w-5xl space-y-8">
        {/* 1. Hero Profile Card */}
        <section className="rounded-2xl border border-gray-200 bg-white/95 p-8 shadow-sm backdrop-blur-xs transition-colors duration-200 dark:border-zinc-800 dark:bg-zinc-950/95">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
            {/* Profile Photo */}
            <div className="h-28 w-28 shrink-0 overflow-hidden rounded-full border-2 border-zinc-200 bg-zinc-100 shadow-xs dark:border-zinc-700 dark:bg-zinc-800">
              <img
                src={PROFILE_PHOTO_PATH}
                alt="Profile photo"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Bio & Links */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-[31.5px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                {PROFILE_NAME}
              </h1>
              <p className="mt-1 text-[15.5px] font-medium text-zinc-500 dark:text-zinc-400">
                {PROFILE_ROLE}
              </p>
              <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                Trained end-to-end across {totalCourses} technical courses in{" "}
                {PHASES.length} phases—from low-level C memory management and Java
                DSA to full-stack web &amp; mobile apps, cloud DevOps, and
                production Agentic AI.
              </p>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-wrap justify-center gap-2.5 md:justify-start">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-[13.5px] font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  GitHub
                </a>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-transparent px-4 py-2 text-[13.5px] font-medium text-zinc-700 transition-colors hover:bg-gray-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  LinkedIn
                </a>

                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-300 bg-transparent px-4 py-2 text-[13.5px] font-medium text-zinc-700 transition-colors hover:bg-gray-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  Resume
                </button>

                <button
                  type="button"
                  onClick={() => setExperienceOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-300 bg-transparent px-4 py-2 text-[13.5px] font-medium text-zinc-700 transition-colors hover:bg-gray-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  Experience
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid w-full grid-cols-3 gap-3 md:w-auto md:grid-cols-1 md:border-l md:border-gray-200 md:pl-6 dark:md:border-zinc-800">
              <div className="rounded-xl bg-zinc-100 px-4 py-2.5 text-center dark:bg-zinc-900">
                <div className="text-[21.5px] font-bold text-zinc-900 dark:text-zinc-50">
                  {totalCourses}
                </div>
                <div className="text-[12.5px] font-medium text-zinc-500 dark:text-zinc-400">
                  Courses
                </div>
              </div>
              <div className="rounded-xl bg-zinc-100 px-4 py-2.5 text-center dark:bg-zinc-900">
                <div className="text-[21.5px] font-bold text-zinc-900 dark:text-zinc-50">
                  {PHASES.length}
                </div>
                <div className="text-[12.5px] font-medium text-zinc-500 dark:text-zinc-400">
                  Phases
                </div>
              </div>
              <div className="rounded-xl bg-zinc-100 px-4 py-2.5 text-center dark:bg-zinc-900">
                <div className="text-[21.5px] font-bold text-zinc-900 dark:text-zinc-50">
                  4
                </div>
                <div className="text-[12.5px] font-medium text-zinc-500 dark:text-zinc-400">
                  Pillars
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Clickable Core Pillars ("What All of This Means Together") */}
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => {
                setSelectedPhaseId(pillar.phases[0]);
                setSearchQuery("");
              }}
              className="group cursor-pointer rounded-2xl border border-gray-200 bg-white/95 p-4 text-left shadow-sm backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950/95 dark:hover:border-zinc-600"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[15.5px] font-semibold text-zinc-900 dark:text-zinc-50">
                  {pillar.label}
                </h2>
                <span className="text-[13.5px] text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:group-hover:text-zinc-50">
                  →
                </span>
              </div>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                {pillar.detail}
              </p>
            </button>
          ))}
        </section>

        {/* 3. Interactive Filter Bar (Phase Tabs + Search + Expand All) */}
        <section className="space-y-4 rounded-2xl border border-gray-200 bg-white/95 p-5 shadow-sm backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-950/95">
          {/* Phase Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedPhaseId("all")}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors ${
                selectedPhaseId === "all"
                  ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              }`}
            >
              All Phases ({totalCourses})
            </button>
            {PHASES.map((phase) => (
              <button
                key={phase.id}
                type="button"
                onClick={() => setSelectedPhaseId(phase.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[15.5px] font-medium transition-colors ${
                  selectedPhaseId === phase.id
                    ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                }`}
              >
                {phase.number}. {phase.shortTitle} ({phase.courses.length})
              </button>
            ))}
          </div>

          {/* Search & Expand Toggle */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills or courses (e.g., Python, Docker, React, Agentic AI)..."
              className="flex-1 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-[15.5px] text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400 dark:focus:ring-zinc-400/20"
            />
            <button
              type="button"
              onClick={handleToggleAll}
              disabled={visibleCourseIds.length === 0}
              className="shrink-0 cursor-pointer rounded-lg border border-gray-300 bg-transparent px-4 py-2 text-[15.5px] font-medium text-zinc-700 transition-colors hover:bg-gray-50 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              {allExpanded ? "Collapse all" : "Expand all"}
            </button>
          </div>
        </section>

        {/* 4. Interactive Phase & Course Roadmap */}
        <section className="space-y-6">
          {filteredPhases.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-white/95 p-8 text-center text-[15.5px] text-zinc-500 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/95 dark:text-zinc-400">
              No courses matched &ldquo;{searchQuery}&rdquo;. Try another keyword.
            </div>
          ) : (
            filteredPhases.map((phase) => (
              <div
                key={phase.id}
                className="rounded-2xl border border-gray-200 bg-white/95 p-6 shadow-sm backdrop-blur-xs transition-colors duration-200 dark:border-zinc-800 dark:bg-zinc-950/95"
              >
                {/* Phase Header */}
                <div className="mb-5 border-b border-gray-100 pb-4 dark:border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-md bg-zinc-900 px-2 py-0.5 text-[13.5px] font-semibold text-white dark:bg-zinc-50 dark:text-zinc-900">
                      Phase {phase.number}
                    </span>
                    <span className="text-[13.5px] font-medium text-zinc-500 dark:text-zinc-400">
                      {phase.courses.length}{" "}
                      {phase.courses.length === 1 ? "course" : "courses"}
                    </span>
                  </div>
                  <h2 className="mt-2 text-[19.5px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                    {phase.title}
                  </h2>
                  <p className="mt-1 text-[15.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {phase.summary}
                  </p>
                </div>

                {/* Expandable Course Cards */}
                <div className="grid gap-3 md:grid-cols-2">
                  {phase.courses.map((course) => {
                    const isOpen = Boolean(expandedCourses[course.id]);
                    return (
                      <div
                        key={course.id}
                        className={`rounded-xl border transition-all duration-200 ${
                          isOpen
                            ? "border-zinc-400 bg-zinc-50/80 shadow-xs dark:border-zinc-600 dark:bg-zinc-900/90"
                            : "border-gray-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleCourse(course.id)}
                          aria-expanded={isOpen}
                          className="flex w-full cursor-pointer items-start justify-between gap-3 p-4 text-left"
                        >
                          <div className="space-y-1">
                            <span className="inline-block rounded-md bg-zinc-100 px-2 py-0.5 text-[12.5px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                              {course.tag}
                            </span>
                            <h3 className="text-[15.5px] font-semibold text-zinc-900 dark:text-zinc-50">
                              {course.title}
                            </h3>
                          </div>
                          <span className="mt-1 shrink-0 text-[15.5px] font-medium text-zinc-400">
                            {isOpen ? "−" : "+"}
                          </span>
                        </button>

                        {isOpen && (
                          <div className="border-t border-gray-200/70 px-4 pt-3 pb-4 text-[13.5px] leading-relaxed text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
                            {course.description}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </section>
      </div>

      {/* Resume Lightbox Modal (Same style as Certificates) */}
      {resumeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume"
          onClick={() => setResumeOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-700 bg-white shadow-2xl dark:bg-zinc-950"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3 dark:border-zinc-800">
              <h3 className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                Resume — {PROFILE_NAME}
              </h3>
              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                aria-label="Close resume preview"
                className="cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                Close ✕
              </button>
            </div>

            {/* Embedded PDF Preview */}
            <div className="flex max-h-[calc(90vh-52px)] items-center justify-center overflow-auto bg-zinc-100 p-4 dark:bg-zinc-900">
              <iframe
                src={RESUME_PATH}
                title="Resume"
                className="h-[75vh] w-full rounded-lg border border-gray-200 bg-white dark:border-zinc-800"
              />
            </div>
          </div>
        </div>
      )}

      {/* Experience Zoom Modal */}
      {experienceOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Experience"
          onClick={() => setExperienceOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl transition-all duration-200 dark:border-zinc-800 dark:bg-zinc-950"
            style={{ animation: "zoomInModal 0.2s ease-out" }}
          >
            <style>{`
              @keyframes zoomInModal {
                from {
                  opacity: 0;
                  transform: scale(0.92);
                }
                to {
                  opacity: 1;
                  transform: scale(1);
                }
              }
            `}</style>

            <div className="flex items-center justify-between border-b border-gray-100 pb-3 dark:border-zinc-800">
              <h2 className="text-[19.5px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                Experience
              </h2>
              <button
                type="button"
                onClick={() => setExperienceOpen(false)}
                aria-label="Close experience modal"
                className="cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                Close ✕
              </button>
            </div>

            <div className="mt-4 max-h-[70vh] space-y-4 overflow-y-auto pr-1">
              {expLoading ? (
                <p className="py-10 text-center text-[15.5px] text-zinc-500 dark:text-zinc-400">
                  Loading experience...
                </p>
              ) : expError ? (
                <p className="py-10 text-center text-[15.5px] text-red-600 dark:text-red-400">
                  {expError}
                </p>
              ) : experiences.length === 0 ? (
                <p className="py-10 text-center text-[15.5px] font-medium text-zinc-600 dark:text-zinc-300">
                  Updating soon...
                </p>
              ) : (
                experiences.map((exp) => (
                  <div
                    key={exp._id}
                    className="rounded-xl border border-gray-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/60"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-[15.5px] font-semibold text-zinc-900 dark:text-zinc-50">
                          {exp.role}
                        </h3>
                        <p className="text-[13.5px] font-medium text-zinc-600 dark:text-zinc-300">
                          {exp.company}
                          {exp.type ? ` · ${exp.type}` : ""}
                        </p>
                      </div>
                      <span className="rounded-md bg-zinc-200/80 px-2 py-0.5 text-[12px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                        {exp.period}
                        {exp.duration ? ` · ${exp.duration}` : ""}
                      </span>
                    </div>

                    {(exp.location || exp.mode) && (
                      <p className="mt-1 text-[12.5px] text-zinc-500 dark:text-zinc-400">
                        {[exp.location, exp.mode].filter(Boolean).join(" · ")}
                      </p>
                    )}

                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {exp.description}
                    </p>

                    {exp.skills && exp.skills.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md bg-zinc-100 px-2 py-0.5 text-[12px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    {exp.attachmentUrl && (
                      <a
                        href={exp.attachmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-zinc-900 underline underline-offset-4 hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-300"
                      >
                        {exp.attachmentLabel || "View attachment"} ↗
                      </a>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}