import { useState } from "react";
import { motion } from "motion/react";
import { SKILLS_DATA } from "../data";
import { Calculator, Briefcase, Code, Settings } from "lucide-react";

export function SkillsCloud() {
  const [activeCategory, setActiveCategory] = useState<"analytical" | "technical" | "business">("technical");

  const getCategoryDetails = (cat: typeof activeCategory) => {
    switch (cat) {
      case "analytical":
        return {
          title: "Analytical & Quantitative",
          tagline: "First-principles mathematical reasoning & statistical modeling",
          icon: <Calculator className="w-5 h-5 text-accent" />,
          color: "border-accent/20 text-accent bg-accent/5",
          desc: "Expertise in quantitative formulation, time-series forecasting, and sensitivity modeling derived from both classical engineering curricula and financial analyst rigor.",
        };
      case "technical":
        return {
          title: "Technical & Engineering",
          tagline: "Software architectures, deep learning & system ops",
          icon: <Code className="w-5 h-5 text-accent" />,
          color: "border-accent/20 text-accent bg-accent/5",
          desc: "Hands-on implementation of custom RAG pipelines, multi-agent AI systems, relational databases, cloud networking architectures (AWS/OCI), and performance scaling.",
        };
      case "business":
        return {
          title: "Business & Leadership",
          tagline: "Corporate governance, coordination & strategic synthesis",
          icon: <Briefcase className="w-5 h-5 text-accent" />,
          color: "border-accent/20 text-accent bg-accent/5",
          desc: "Strategic coordination of student bodies, research-driven publication pipelines, university-level tournament operations, and client-facing stakeholder communication.",
        };
    }
  };

  const details = getCategoryDetails(activeCategory);
  const currentSkillsList = SKILLS_DATA[activeCategory];

  return (
    <div id="skills-section" className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex flex-col md:flex-row gap-8 items-stretch">
        
        {/* Category Pickers */}
        <div className="w-full md:w-80 flex flex-col gap-3 shrink-0 justify-center">
          {(["technical", "analytical", "business"] as const).map((cat) => {
            const isSelected = activeCategory === cat;
            const info = getCategoryDetails(cat);
            return (
              <button
                key={cat}
                id={`skills-tab-${cat}`}
                onClick={() => setActiveCategory(cat)}
                className={`w-full text-left p-4.5 rounded-none border transition-all duration-300 flex items-start gap-4 cursor-pointer ${
                  isSelected
                    ? "bg-[#0E0E0E] border-accent/40 text-accent"
                    : "border-ink hover:border-slate-800 bg-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <div className={`p-2 rounded-none border ${isSelected ? info.color : "border-ink bg-black/40 text-slate-500"}`}>
                  {info.icon}
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm tracking-wide leading-tight">{info.title}</h4>
                  <p className="font-sans text-[11px] text-slate-500 mt-1 leading-snug">{info.tagline}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Skill Details Panel */}
        <div className="flex-1 bg-[#0E0E0E]/80 border border-ink rounded-none p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
          
          <div>
            <div className="flex items-center gap-3.5 mb-3">
              <div className={`p-2 rounded-none border ${details.color}`}>
                {details.icon}
              </div>
              <h3 className="serif font-extrabold text-slate-100 text-lg tracking-wide">{details.title}</h3>
            </div>
            
            <p className="text-slate-400 text-xs font-sans leading-relaxed mb-6 border-b border-ink pb-4">
              {details.desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentSkillsList.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className="flex items-start gap-3 p-3 bg-black/45 rounded-none border border-ink hover:border-accent/25 transition-colors"
                >
                  <div className="w-1.5 h-1.5 rounded-none bg-accent mt-2 shrink-0" />
                  <span className="font-mono text-[11px] text-slate-300 tracking-wide font-medium leading-normal">{skill}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-ink flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-mono text-[9px] text-slate-500 flex items-center gap-1">
              <Settings className="w-3.5 h-3.5 text-accent" />
              Dynamic competency coordinates active
            </span>
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-none bg-neutral-800" />
              <span className="w-2 h-2 rounded-none bg-neutral-800" />
              <span className="w-2 h-2 rounded-none bg-accent" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
