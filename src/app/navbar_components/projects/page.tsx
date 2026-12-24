import { Suspense } from "react";
import { connection } from "next/server";
import Navbar from "@/helping_components/NavBar";
import { connect } from "@/dbConfig/dbConfig";
import Project from "@/models/projectModel";

interface ProjectItem {
  _id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  status?: string;
}

async function getProjects(): Promise<ProjectItem[]> {
  await connection(); // Forces dynamic rendering at request time

  try {
    await connect();
    const docs = await Project.find().sort({ createdAt: -1 }).lean();

    return docs.map((doc: any) => ({
      _id: doc._id.toString(),
      title: doc.title,
      description: doc.description || "",
      techStack: Array.isArray(doc.techStack) ? doc.techStack : [],
      githubUrl: doc.githubUrl || undefined,
      liveUrl: doc.liveUrl || undefined,
      status: doc.status || undefined,
    }));
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    return [];
  }
}

// Dynamic Server Component wrapped in Suspense
async function ProjectsList() {
  const projects = await getProjects();

  if (projects.length === 0) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-gray-200 bg-white/95 p-6 text-center text-sm text-zinc-500 shadow-sm backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-950/95 dark:text-zinc-400">
        No projects found yet.
      </div>
    );
  }

  return (
    <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <article
          key={project._id}
          className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white/95 p-6 shadow-sm backdrop-blur-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950/95"
        >
          <div>
            {/* Title & Status Badge */}
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                {project.title}
              </h2>
              {project.status && (
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    project.status.toLowerCase() === "completed"
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                  }`}
                >
                  {project.status}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {project.description}
            </p>

            {/* Tech Stack Tags */}
            {project.techStack.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Action Links */}
          {(project.githubUrl || project.liveUrl) && (
            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-gray-100 pt-4 dark:border-zinc-800">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  Code
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-gray-300 bg-transparent px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-gray-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  Live Demo
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14 3h7m0 0v7m0-7L10 14M5 7v12a2 2 0 002 2h12"
                    />
                  </svg>
                </a>
              )}
            </div>
          )}
        </article>
      ))}
    </section>
  );
}

// Static shell page — prerenders instantly, streams <ProjectsList /> at request time
export default function ProjectsPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden bg-gray-100 px-4 pt-28 pb-16 transition-colors duration-200 dark:bg-zinc-900">
      {/* Shared Floating Navbar */}
      <Navbar />

      {/* Bouncing Background Shapes */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-[12%] left-[8%] h-16 w-16 animate-bounce rounded-full bg-zinc-300/70 dark:bg-zinc-700/50"
          style={{ animationDuration: "3.2s", animationDelay: "0s" }}
        />
        <div
          className="absolute top-[20%] right-[12%] h-12 w-12 animate-bounce rounded-xl bg-gray-300/80 dark:bg-zinc-800/70"
          style={{ animationDuration: "2.8s", animationDelay: "0.4s" }}
        />
        <div
          className="absolute bottom-[18%] left-[15%] h-20 w-20 animate-bounce rounded-2xl bg-zinc-200/90 dark:bg-zinc-800/60"
          style={{ animationDuration: "3.8s", animationDelay: "0.8s" }}
        />
        <div
          className="absolute right-[10%] bottom-[15%] h-14 w-14 animate-bounce rounded-full bg-gray-400/30 dark:bg-zinc-600/40"
          style={{ animationDuration: "3.0s", animationDelay: "1.2s" }}
        />
        <div
          className="absolute top-[55%] left-[6%] h-10 w-10 animate-bounce rounded-lg bg-zinc-300/60 dark:bg-zinc-700/40"
          style={{ animationDuration: "2.5s", animationDelay: "0.2s" }}
        />
        <div
          className="absolute top-[48%] right-[6%] h-24 w-24 animate-bounce rounded-full bg-gray-200/80 dark:bg-zinc-800/50"
          style={{ animationDuration: "4.2s", animationDelay: "0.6s" }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-5xl space-y-10">
        {/* Page Header */}
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Projects
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            A collection of things I&apos;ve built and experimented with.
          </p>
        </div>

        {/* Suspense boundary keeps the page compatible with cacheComponents */}
        <Suspense
          fallback={
            <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
              Loading projects...
            </p>
          }
        >
          <ProjectsList />
        </Suspense>
      </div>
    </main>
  );
}