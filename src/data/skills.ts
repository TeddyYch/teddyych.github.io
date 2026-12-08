import type { Tone } from "@/components/SkillCard";

export type EvidenceContext = "MINGTO" | "Stock Thesis Monitor" | "Recruit HK" | "HKT" | "YMCA" | "Kinetix" | "Ask IT" | "Portfolio interface" | "Approved skills profile";

export interface SkillItem { name: string; evidence: EvidenceContext[]; }
export interface SkillCategory {
  id: string;
  title: string;
  tone: Tone;
  description: string;
  supports: string;
  evidenceNote: string;
  evidenceLinks?: { label: string; href: string }[];
  evidenceTags: string[];
  items: SkillItem[];
}

const profileOnly = (name: string): SkillItem => ({ name, evidence: ["Approved skills profile"] });

export const skillCategories: SkillCategory[] = [
  {
    id: "systems", title: "Business Systems Analysis", tone: "purple",
    description: "Translate business needs into system requirements, decision rules and acceptance criteria.",
    supports: "Requirements discovery, gap analysis, prioritisation and validation.",
    evidenceNote: "At Recruit HK I analyse business and technical requirements, align stakeholders on MVP priorities and define success KPIs.",
    evidenceTags: ["Discovery", "Prioritisation", "Validation"],
    evidenceLinks: [{ label: "Recruit HK case study", href: "#recruit-case-study" }],
    items: [{ name: "Requirements", evidence: ["Recruit HK"] }, { name: "Gap analysis", evidence: ["Recruit HK"] }, { name: "MVP prioritisation", evidence: ["Recruit HK"] }, { name: "KPI definition", evidence: ["Recruit HK"] }],
  },
  {
    id: "programming", title: "Programming & Web Foundations", tone: "blue",
    description: "Core programming languages and browser foundations for maintainable software.",
    supports: "Application logic, typed interfaces, data handling, and standards-based web delivery.",
    evidenceNote: "At Ask IT I implemented accounting logic in Python. Stock Thesis Monitor uses Python to validate research signals.",
    evidenceLinks: [{ label: "Ask IT experience", href: "#ask-it" }, { label: "Stock Thesis Monitor", href: "#stock-monitor" }],
    evidenceTags: ["Coursework", "Internships", "Automation", "Portfolio projects"],
    items: [{ name: "Python", evidence: ["Ask IT", "Stock Thesis Monitor"] }, profileOnly("Java"), profileOnly("C++"), { name: "TypeScript", evidence: ["MINGTO", "Portfolio interface"] }, { name: "JavaScript", evidence: ["Portfolio interface"] }, { name: "HTML", evidence: ["Portfolio interface"] }, { name: "CSS", evidence: ["Portfolio interface"] }, { name: "SQL", evidence: ["MINGTO"] }],
  },
  {
    id: "frontend", title: "Frontend & Interactive UI", tone: "teal",
    description: "Responsive and accessible product interfaces with purposeful interaction and motion.",
    supports: "Component architecture, responsive product layouts, accessible interaction, and purposeful interface motion.",
    evidenceNote: "Demonstrated through the MINGTO interface and this portfolio's responsive and accessible interactions.",
    evidenceLinks: [{ label: "MINGTO HK", href: "#product" }],
    evidenceTags: ["MINGTO", "Portfolio interface", "Responsive UI"],
    items: [{ name: "React", evidence: ["MINGTO", "Portfolio interface"] }, { name: "Vite", evidence: ["MINGTO", "Portfolio interface"] }, { name: "Tailwind CSS", evidence: ["Portfolio interface"] }, { name: "Responsive Design", evidence: ["MINGTO", "Portfolio interface"] }, { name: "Accessibility", evidence: ["Portfolio interface"] }, { name: "CSS 3D", evidence: ["Portfolio interface"] }, { name: "SVG", evidence: ["Portfolio interface"] }],
  },
  {
    id: "backend", title: "Backend & Data", tone: "green",
    description: "API integration and persistence across relational and document-based data.",
    supports: "Structured data flows, REST integration, application persistence, and database maintenance.",
    evidenceNote: "Used across REST API integrations, PostgreSQL-backed MINGTO workflows, and SQLite research storage and internship database work.",
    evidenceLinks: [{ label: "Stock Thesis Monitor", href: "#stock-monitor" }],
    evidenceTags: ["REST integration", "MINGTO", "Database work"],
    items: [{ name: "REST APIs", evidence: ["MINGTO"] }, { name: "PostgreSQL", evidence: ["MINGTO"] }, profileOnly("MySQL"), { name: "MongoDB", evidence: ["Ask IT"] }, { name: "SQLite", evidence: ["Stock Thesis Monitor"] }, profileOnly("Firebase")],
  },
  {
    id: "security", title: "Security Operations", tone: "orange",
    description: "Alert investigation across endpoint, authentication, and network activity.",
    supports: "Frontline SOC investigation, evidence review, incident documentation, and initial containment collaboration.",
    evidenceNote: "Supported by HKT SOC alert triage and investigation experience using SIEM and EDR platforms.",
    evidenceLinks: [{ label: "HKT experience", href: "#hkt" }],
    evidenceTags: ["HKT SOC", "SIEM", "EDR"],
    items: [{ name: "SIEM Alert Triage", evidence: ["HKT"] }, { name: "Endpoint Investigation", evidence: ["HKT"] }, { name: "Splunk", evidence: ["HKT"] }, { name: "Elastic", evidence: ["HKT"] }, { name: "CrowdStrike Falcon", evidence: ["HKT"] }, { name: "Cortex XDR", evidence: ["HKT"] }, { name: "Carbon Black Cloud", evidence: ["HKT"] }, { name: "Darktrace", evidence: ["HKT"] }],
  },
  {
    id: "automation", title: "Automation, Cloud & Delivery", tone: "purple",
    description: "Workflow orchestration, source control, deployment, and delivery tooling.",
    supports: "Business-process automation, version-controlled delivery, deployment workflows, and technical exploration.",
    evidenceNote: "I built HR workflows at YMCA. At Recruit HK I coordinate cloud infrastructure work, vendor dependencies and milestones.",
    evidenceLinks: [{ label: "YMCA experience", href: "#ymca" }, { label: "Recruit HK case study", href: "#recruit-case-study" }],
    evidenceTags: ["YMCA", "Recruit HK", "Delivery"],
    items: [{ name: "Zapier", evidence: ["YMCA"] }, { name: "n8n", evidence: ["YMCA"] }, { name: "Make", evidence: ["YMCA"] }, { name: "Git", evidence: ["Portfolio interface"] }, { name: "GitHub", evidence: ["Portfolio interface"] }, { name: "GitHub Actions", evidence: ["Portfolio interface"] }, { name: "Vercel", evidence: ["MINGTO"] }, profileOnly("Linux"), profileOnly("Jupyter")],
  },
  {
    id: "creative", title: "Design & Creative Tools", tone: "red",
    description: "Visual, layout, video, and audio-production tools supporting interface and content work.",
    supports: "Image editing, layout, illustration, video editing, and audio production alongside technical work.",
    evidenceNote: "Used as a secondary capability for interface visuals, image editing, layout, video, and audio work.",
    evidenceTags: ["Interface visuals", "Image editing", "Media production"],
    items: [profileOnly("Photoshop"), profileOnly("Illustrator"), profileOnly("InDesign"), profileOnly("Premiere Pro"), profileOnly("GarageBand")],
  },
];
