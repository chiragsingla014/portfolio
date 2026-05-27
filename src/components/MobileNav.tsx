"use client";

import { useState } from "react";
import Image from "next/image";
import { profile } from "@/data/profile";

function MenuIcon() {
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
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="M22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 left-4 z-40 p-2 bg-background-secondary border border-border rounded-lg text-foreground"
        aria-label="Open menu"
      >
        <MenuIcon />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm">
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 p-2 text-foreground"
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-border mb-4">
              <Image src={profile.avatar} alt={profile.name} fill className="object-cover" />
            </div>
            <h1 className="text-xl font-semibold text-foreground">{profile.name}</h1>
            <p className="text-sm text-foreground-muted font-mono">{profile.role}</p>
            <p className="text-xs text-foreground-muted mt-1 mb-4">{profile.location}</p>
            <p className="text-sm text-foreground-muted max-w-xs mb-6">{profile.intro}</p>
            <div className="flex gap-4">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-foreground-muted hover:text-accent-green transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon />
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-foreground-muted hover:text-accent-blue transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <a
                href={profile.social.email}
                className="p-2 text-foreground-muted hover:text-accent-purple transition-colors"
                aria-label="Email"
              >
                <MailIcon />
              </a>
            </div>
            <div className="mt-8 bg-background-tertiary rounded p-3 font-mono text-xs">
              <div className="flex items-center gap-2 text-foreground-muted">
                <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
                <span>{profile.status.text}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}