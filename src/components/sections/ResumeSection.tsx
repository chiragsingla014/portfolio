"use client";

import { profile } from "@/data/profile";

function DownloadIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" x2="8" y1="13" y2="13" />
      <line x1="16" x2="8" y1="17" y2="17" />
      <line x1="10" x2="8" y1="9" y2="9" />
    </svg>
  );
}

export function ResumeSection() {
  return (
    <div className="p-8 flex flex-col items-center justify-center min-h-[400px]">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-background-secondary border border-border rounded-lg mb-6 text-accent-yellow">
          <FileIcon />
        </div>

        <h2 className="text-2xl font-semibold text-foreground mb-2">
          resume.pdf
        </h2>

        <p className="text-foreground-muted mb-8 max-w-md">
          Download my resume to learn more about my experience, skills, and
          qualifications.
        </p>

        <a
          href={profile.resumePath}
          download
          className="inline-flex items-center gap-3 px-6 py-3 bg-accent-green text-background font-medium rounded-lg hover:bg-accent-green/90 transition-colors"
        >
          <DownloadIcon />
          Download Resume
        </a>
      </div>
    </div>
  );
}