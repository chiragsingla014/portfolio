"use client";

export type TabId = "about" | "projects" | "experience" | "contact" | "resume";

interface Tab {
  id: TabId;
  label: string;
  extension: string;
}

const tabs: Tab[] = [
  { id: "about", label: "about", extension: ".md" },
  { id: "projects", label: "projects", extension: ".md" },
  { id: "experience", label: "experience", extension: ".md" },
  { id: "contact", label: "contact", extension: "" },
  { id: "resume", label: "resume", extension: ".pdf" },
];

interface FileTabsProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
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

function getFileIcon(extension: string) {
  switch (extension) {
    case ".tsx":
      return <span className="text-accent-blue">TS</span>;
    case ".md":
      return <span className="text-accent-purple">MD</span>;
    case "":
      return <span className="text-accent-green">•</span>;
    case ".pdf":
      return <span className="text-accent-yellow">PDF</span>;
    default:
      return <span className="text-foreground-muted">F</span>;
  }
}

export function FileTabs({ activeTab, onTabChange }: FileTabsProps) {
  return (
    <div className="flex bg-background-secondary border-b border-border overflow-x-auto">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`
            group flex items-center gap-2 px-4 py-2.5 text-sm font-mono
            border-r border-border-subtle transition-colors
            ${
              activeTab === tab.id
                ? "bg-background text-foreground border-t-2 border-t-accent-blue"
                : "text-foreground-muted hover:text-foreground hover:bg-background-tertiary"
            }
          `}
        >
          <span className="text-xs">{getFileIcon(tab.extension)}</span>
          <span>
            {tab.label}
            <span className="text-foreground-muted">{tab.extension}</span>
          </span>
          <span className="opacity-0 group-hover:opacity-50 hover:opacity-100 transition-opacity ml-1">
            <CloseIcon />
          </span>
        </button>
      ))}
    </div>
  );
}