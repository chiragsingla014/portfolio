"use client";

import { useState } from "react";
import { FileTabs, TabId } from "./FileTabs";
import {
  AboutSection,
  ProjectsSection,
  ExperienceSection,
  ContactSection,
  ResumeSection,
} from "./sections";

export function ContentArea() {
  const [activeTab, setActiveTab] = useState<TabId>("about");

  const renderContent = () => {
    switch (activeTab) {
      case "about":
        return <AboutSection />;
      case "projects":
        return <ProjectsSection />;
      case "experience":
        return <ExperienceSection />;
      case "contact":
        return <ContactSection />;
      case "resume":
        return <ResumeSection />;
      default:
        return <AboutSection />;
    }
  };

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <FileTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 overflow-auto bg-background min-h-8">
        {renderContent()}
      </main>
    </div>
  );
}