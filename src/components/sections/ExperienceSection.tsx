"use client";

import { profile } from "@/data/profile";

export function ExperienceSection() {
  return (
    <div className="p-8 flex items-center justify-center min-h-full">
      <div className="w-full max-w-3xl">
        <h2 className="text-2xl font-semibold text-foreground mb-6">
          Experience
        </h2>

        <div className="space-y-6">
          {profile.experience.map((exp, index) => (
            <article
              key={exp.id}
              className="relative bg-background-secondary border border-border rounded-lg p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {exp.role}
                  </h3>
                  <p className="text-accent-blue font-mono text-sm">
                    {exp.company}
                  </p>
                </div>
                <span className="text-sm text-foreground-muted font-mono shrink-0">
                  {exp.duration}
                </span>
              </div>

              <ul className="space-y-2">
                {exp.highlights.map((highlight, hIndex) => (
                  <li
                    key={hIndex}
                    className="flex items-start gap-3 text-foreground-muted text-sm"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent-green mt-2 shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>

              {index < profile.experience.length - 1 && (
                <div className="absolute -bottom-3 left-8 w-px h-6 bg-border-subtle" />
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}