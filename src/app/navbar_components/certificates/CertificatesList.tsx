"use client";

import { useEffect, useState } from "react";

export interface CertificateItem {
  name: string;
  title: string;
  src: string;
  isPdf: boolean;
}

interface CertificatesListProps {
  certificates: CertificateItem[];
  folderPath: string;
}

export default function CertificatesList({
  certificates,
  folderPath,
}: CertificatesListProps) {
  const [selected, setSelected] = useState<CertificateItem | null>(null);

  // Close zoom modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Hide the navbar & lock background scrolling while a certificate is open
  useEffect(() => {
    if (selected) {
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
  }, [selected]);

  if (certificates.length === 0) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-gray-200 bg-white/95 p-6 text-center text-base text-zinc-500 shadow-sm backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-950/95 dark:text-zinc-400">
        No certificates found in{" "}
        <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-sm text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
          {folderPath}
        </code>
        . Drop image or PDF files there and refresh the page.
      </div>
    );
  }

  return (
    <>
      {/* List Format */}
      <ul className="space-y-4">
        {certificates.map((cert) => (
          <li key={cert.src}>
            <button
              type="button"
              onClick={() => setSelected(cert)}
              className="group flex w-full cursor-pointer items-center gap-5 rounded-2xl border border-gray-200 bg-white/95 p-4 text-left shadow-sm backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950/95"
            >
              {/* Thumbnail */}
              <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800">
                {cert.isPdf ? (
                  <span className="text-sm font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-300">
                    PDF
                  </span>
                ) : (
                  <img
                    src={cert.src}
                    alt={cert.title}
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                )}
              </div>

              {/* Title & Hint */}
              <div className="min-w-0 flex-1">
                <h2 className="truncate text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  {cert.title}
                </h2>
                <p className="mt-1 truncate text-sm text-zinc-500 dark:text-zinc-400">
                  {cert.name}
                </p>
              </div>

              {/* Zoom indicator */}
              <span className="shrink-0 rounded-full border border-gray-200 px-3.5 py-1.5 text-sm font-medium text-zinc-600 transition-colors group-hover:bg-zinc-900 group-hover:text-white dark:border-zinc-700 dark:text-zinc-300 dark:group-hover:bg-zinc-50 dark:group-hover:text-zinc-900">
                View
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Zoom Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-700 bg-white shadow-2xl dark:bg-zinc-950"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3.5 dark:border-zinc-800">
              <h3 className="truncate text-base font-semibold text-zinc-900 dark:text-zinc-50">
                {selected.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close certificate preview"
                className="cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                Close ✕
              </button>
            </div>

            {/* Zoomed Content */}
            <div className="flex max-h-[calc(90vh-58px)] items-center justify-center overflow-auto bg-zinc-100 p-4 dark:bg-zinc-900">
              {selected.isPdf ? (
                <iframe
                  src={selected.src}
                  title={selected.title}
                  className="h-[75vh] w-full rounded-lg border border-gray-200 bg-white dark:border-zinc-800"
                />
              ) : (
                <img
                  src={selected.src}
                  alt={selected.title}
                  className="max-h-[75vh] w-auto rounded-lg object-contain shadow-md"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}