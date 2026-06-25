import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { EDUCATION_DATA, EXPERIENCE_DATA, PROJECTS_DATA, LEADERSHIP_DATA, PUBLICATION_DATA } from "../data";
import { Calendar, Award, Building, BookOpen, GraduationCap, ChevronDown, CheckCircle, ExternalLink, ShieldCheck } from "lucide-react";

type TabType = "all" | "experience" | "projects" | "leadership" | "education";

export function TimelineHub() {
  const [activeTab, setActiveTab] = useState<TabType>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  // Compile timeline nodes with standard structures
  const timelineNodes: {
    id: string;
    type: TabType;
    title: string;
    subtitle: string;
    period: string;
    badge?: string;
    bullets: string[];
    tech?: string[];
    link?: string;
  }[] = [
    // Work Experience
    ...EXPERIENCE_DATA.map((exp, idx) => ({
      id: `exp-${idx}`,
      type: "experience" as TabType,
      title: exp.role,
      subtitle: exp.company,
      period: exp.duration,
      badge: "Professional Experience",
      bullets: exp.bullets,
    })),
    // Key Projects
    ...PROJECTS_DATA.map((proj, idx) => ({
      id: `proj-${idx}`,
      type: "projects" as TabType,
      title: proj.title,
      subtitle: proj.tagline,
      period: proj.year,
      badge: proj.category,
      bullets: proj.bullets,
      tech: proj.tech,
    })),
    // Leadership & Responsibility
    ...LEADERSHIP_DATA.map((lead, idx) => ({
      id: `lead-${idx}`,
      type: "leadership" as TabType,
      title: lead.role,
      subtitle: lead.organization,
      period: idx === 0 ? "2025 – Present" : "2024 – 2025",
      badge: "Leadership Role",
      bullets: lead.bullets,
    })),
    // Publication
    {
      id: "publication-node",
      type: "projects" as TabType,
      title: `Publication: ${PUBLICATION_DATA.title}`,
      subtitle: `Co-authored paper published on ${PUBLICATION_DATA.publisher}`,
      period: PUBLICATION_DATA.year,
      badge: "Academic Research",
      bullets: [
        `Authors: ${PUBLICATION_DATA.authors}`,
        `DOI: ${PUBLICATION_DATA.doi}`,
        ...PUBLICATION_DATA.bullets
      ],
      link: PUBLICATION_DATA.url
    },
    // Education
    ...EDUCATION_DATA.map((edu, idx) => ({
      id: `edu-${idx}`,
      type: "education" as TabType,
      title: edu.degree,
      subtitle: edu.institution,
      period: edu.year,
      badge: edu.score,
      bullets: [],
    })),
  ];

  const filteredNodes = timelineNodes.filter((node) => activeTab === "all" || node.type === activeTab);

  const getNodeIcon = (type: TabType) => {
    switch (type) {
      case "experience":
        return <Building className="w-4.5 h-4.5 text-accent" />;
      case "projects":
        return <BookOpen className="w-4.5 h-4.5 text-accent" />;
      case "leadership":
        return <Award className="w-4.5 h-4.5 text-accent" />;
      case "education":
        return <GraduationCap className="w-4.5 h-4.5 text-accent" />;
      default:
        return <BookOpen className="w-4.5 h-4.5 text-slate-400" />;
    }
  };

  return (
    <div id="timeline-section" className="max-w-4xl mx-auto px-4 py-8">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10 bg-black/40 p-1.5 border border-ink rounded-none w-fit mx-auto">
        {(["all", "experience", "projects", "leadership", "education"] as const).map((tab) => (
          <button
            key={tab}
            id={`tab-filter-${tab}`}
            onClick={() => {
              setActiveTab(tab);
              setExpandedId(null);
            }}
            className={`px-4 py-2 rounded-none text-xs font-mono font-bold uppercase tracking-widest transition-all cursor-pointer ${
              activeTab === tab
                ? "bg-accent text-black border border-accent"
                : "text-slate-500 hover:text-slate-200 bg-transparent border border-transparent"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Nodes List */}
      <div className="relative border-l border-ink ml-4 md:ml-32 pl-8 md:pl-12 space-y-8">
        <AnimatePresence mode="popLayout">
          {filteredNodes.map((node, index) => {
            const isExpanded = expandedId === node.id;
            const hasBullets = node.bullets.length > 0;

            return (
              <motion.div
                key={node.id}
                id={`timeline-card-${node.id}`}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.25 }}
                className="relative"
              >
                {/* Visual Timeline Marker Node */}
                <div className="absolute -left-[41px] md:-left-[57px] top-1.5 p-2 bg-black rounded-none border border-ink flex items-center justify-center shrink-0 shadow-lg">
                  {getNodeIcon(node.type)}
                </div>

                {/* Left Side Year Offset for large screen desktop layouts */}
                <div className="hidden md:block absolute -left-44 top-3 w-28 text-right font-mono text-xs text-slate-500 font-bold tracking-wider uppercase">
                  {node.period.split("–")[0]?.trim() || node.period}
                </div>

                {/* Core Card Container */}
                <div className="bg-[#0E0E0E]/80 hover:bg-[#0E0E0E] border border-ink rounded-none p-5 md:p-6 transition-colors shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="font-mono text-[8px] bg-black text-slate-400 px-2 py-0.5 rounded-none border border-ink font-bold uppercase tracking-wider">
                          {node.type}
                        </span>
                        {node.badge && (
                          <span className="font-mono text-[8px] bg-accent/15 text-accent px-2 py-0.5 rounded-none border border-accent/25 font-bold uppercase tracking-wider">
                            {node.badge}
                          </span>
                        )}
                      </div>
                      <h4 className="serif font-extrabold text-slate-100 text-sm md:text-base tracking-wide leading-snug">
                        {node.title}
                      </h4>
                      <p className="font-sans text-xs text-slate-400 mt-1 leading-tight">
                        {node.subtitle}
                      </p>
                    </div>
                    <div className="font-mono text-[10px] text-slate-500 flex items-center gap-1.5 shrink-0 mt-1 sm:mt-0 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-accent/60" />
                      {node.period}
                    </div>
                  </div>

                  {/* Bullet Points Expansion */}
                  {hasBullets && (
                    <div className="mt-4 border-t border-ink pt-4">
                      {/* Interactive toggle header for items in mobile or large screens */}
                      <button
                        id={`timeline-toggle-${node.id}`}
                        onClick={() => toggleExpand(node.id)}
                        className="flex items-center justify-between w-full text-slate-400 hover:text-slate-200 text-xs font-mono transition-colors cursor-pointer"
                      >
                        <span className="uppercase tracking-wider font-bold">{isExpanded ? "Hide Details" : "View Details & Scope"}</span>
                        <ChevronDown className={`w-4 h-4 text-accent transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden mt-3"
                          >
                            <ul className="space-y-3 pl-1">
                              {node.bullets.map((bullet, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-400 leading-relaxed font-sans">
                                  <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                            
                            {node.tech && (
                              <div className="mt-4 pt-3 border-t border-ink flex flex-wrap gap-1.5 items-center">
                                <span className="font-mono text-[8px] text-slate-500 font-bold uppercase tracking-widest mr-1">Engine/Tools:</span>
                                {node.tech.map((t) => (
                                  <span key={t} className="font-mono text-[10px] bg-black text-slate-300 px-2 py-0.5 rounded-none border border-ink">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            )}

                            {node.link && (
                              <div className="mt-4 pt-3 border-t border-ink">
                                <a
                                  href={node.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 font-mono font-bold text-xs text-accent hover:text-yellow-500 transition-colors uppercase tracking-wider"
                                >
                                  <span>Open Resource Portal</span>
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
