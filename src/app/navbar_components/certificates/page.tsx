import fs from "fs";
import path from "path";
import Navbar from "@/helping_components/NavBar";
import CertificatesList, { type CertificateItem } from "./CertificatesList";

// ==========================================
// Variable pointing to your certificates folder
// (relative to your project root; must be inside /public so the browser can load them)
// ==========================================
const CERTIFICATES_FOLDER = "public/certificates";

const ALLOWED_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".gif",
  ".svg",
  ".pdf",
]);

function formatTitle(filename: string): string {
  const withoutExt = filename.replace(/\.[^/.]+$/, "");
  return withoutExt
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function getCertificates(): CertificateItem[] {
  const fullPath = path.join(process.cwd(), CERTIFICATES_FOLDER);

  if (!fs.existsSync(fullPath)) {
    return [];
  }

  // Convert "public/certificates" -> "/certificates" for browser URLs
  const publicPrefix =
    "/" +
    CERTIFICATES_FOLDER.replace(/^public[\\/]?/, "").replace(/\\/g, "/");

  return fs
    .readdirSync(fullPath, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) =>
      ALLOWED_EXTENSIONS.has(path.extname(name).toLowerCase())
    )
    .sort((a, b) => a.localeCompare(b))
    .map((name) => ({
      name,
      title: formatTitle(name),
      src: `${publicPrefix === "/" ? "" : publicPrefix}/${encodeURIComponent(name)}`,
      isPdf: path.extname(name).toLowerCase() === ".pdf",
    }));
}

export default function CertificatesPage() {
  const certificates = getCertificates();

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
      <div className="relative z-10 w-full max-w-3xl space-y-8">
        {/* Page Header */}
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Certifications
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Click any certificate below to zoom in and view it clearly.
          </p>
        </div>

        {/* Certificates List + Zoom Modal */}
        <CertificatesList
          certificates={certificates}
          folderPath={CERTIFICATES_FOLDER}
        />
      </div>
    </main>
  );
}