"use client";

import { useState, FormEvent } from "react";
import { profile } from "@/data/profile";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("sent");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };


  return (
    <div className="p-8 flex items-center justify-center min-h-full">
      <div className="w-full max-w-xl">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          {profile.contact.heading}
        </h2>
        <p className="text-foreground-muted mb-8">{profile.contact.description}</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-mono text-foreground-muted mb-2"
            >
              {profile.contact.formLabels.name}
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              required
              className="w-full px-4 py-3 bg-background-secondary border border-border rounded-lg text-foreground placeholder:text-foreground-muted/50 focus:outline-none focus:border-accent-blue transition-colors"
              placeholder="Your name"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-mono text-foreground-muted mb-2"
            >
              {profile.contact.formLabels.email}
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, email: e.target.value }))
              }
              required
              className="w-full px-4 py-3 bg-background-secondary border border-border rounded-lg text-foreground placeholder:text-foreground-muted/50 focus:outline-none focus:border-accent-blue transition-colors"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-mono text-foreground-muted mb-2"
            >
              {profile.contact.formLabels.message}
            </label>
            <textarea
              id="message"
              value={formData.message}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, message: e.target.value }))
              }
              required
              rows={5}
              className="w-full px-4 py-3 bg-background-secondary border border-border rounded-lg text-foreground placeholder:text-foreground-muted/50 focus:outline-none focus:border-accent-blue transition-colors resize-none"
              placeholder="Your message..."
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full px-6 py-3 bg-accent-green text-background font-medium rounded-lg hover:bg-accent-green/90 focus:outline-none focus:ring-2 focus:ring-accent-green focus:ring-offset-2 focus:ring-offset-background transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === "sending"
              ? "Sending..."
              : status === "sent"
              ? "Message Sent!"
              : profile.contact.formLabels.submit}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-border-subtle">
          <p className="text-sm text-foreground-muted font-mono">
            Or reach out directly:{" "}
            <a
              href={profile.social.email}
              className="text-accent-blue hover:underline"
            >
              {profile.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}