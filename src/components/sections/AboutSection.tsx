"use client";

import { profile } from "@/data/profile";

export function AboutSection() {
  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-6">
          {profile.about.heading}
        </h2>

        <div className="space-y-4">
          {profile.about.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-foreground-muted leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-background-secondary border border-border rounded-lg p-5">
          <h3 className="text-sm font-mono text-accent-green mb-4 uppercase tracking-wider">
            Interests
          </h3>
          <ul className="space-y-2">
            {profile.about.interests.map((interest, index) => (
              <li key={index} className="flex items-center gap-2 text-foreground-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
                {interest}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-background-secondary border border-border rounded-lg p-5">
          <h3 className="text-sm font-mono text-accent-purple mb-4 uppercase tracking-wider">
            Current Focus
          </h3>
          <ul className="space-y-2">
            {profile.about.currentFocus.map((focus, index) => (
              <li key={index} className="flex items-center gap-2 text-foreground-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-yellow" />
                {focus}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}