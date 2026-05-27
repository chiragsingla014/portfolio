"use client";

import Image from "next/image";
import { profile } from "@/data/profile";

function ExternalLinkIcon() {
  return (
    <svg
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
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" x2="21" y1="14" y2="3" />
    </svg>
  );
}

export function ProjectsSection() {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold text-foreground mb-6">Projects</h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {profile.projects.map((project) => (
          <article
            key={project.id}
            className="group bg-background-secondary border border-border rounded-lg overflow-hidden hover:border-border transition-colors"
          >
            <div className="relative aspect-video bg-background-tertiary">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-contain opacity-50 group-hover:opacity-100 transition-opacity"
              />
            </div>

            <div className="p-5">
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="text-lg font-semibold text-foreground">
                  {project.title}
                </h3>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground-muted hover:text-accent-green transition-colors shrink-0"
                  aria-label={`View ${project.title}`}
                >
                  <ExternalLinkIcon />
                </a>
              </div>

              <p className="text-sm text-foreground-muted mb-4 line-clamp-10">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 text-xs font-mono bg-background-tertiary text-foreground-muted rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}