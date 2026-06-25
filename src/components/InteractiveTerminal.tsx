import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal, Bot, Server, ShieldCheck, Play, RotateCcw, AlertTriangle, FileText, CheckCircle } from "lucide-react";

interface LogMessage {
  agent: "retrieval" | "synthesis" | "verification" | "system";
  text: string;
  type: "info" | "success" | "warning";
  timestamp: string;
}

const SAMPLE_QUERIES = [
  {
    id: "alzheimers",
    label: "Alzheimer's Therapeutics",
    query: "Analyze Phase III trial results & patent filings for Alzheimer's drug candidates.",
    logs: [
      { agent: "system", text: "Initializing Aletheon AI Orchestrator...", type: "info" },
      { agent: "retrieval", text: "Querying semantic vector database for Alzheimer's targets (Beta-Amyloid/Tau)...", type: "info" },
      { agent: "retrieval", text: "Semantic Search hits: USPTO Patent US-114529-B2 & 4 ClinicalTrials.gov active listings.", type: "success" },
      { agent: "retrieval", text: "Parsed FDA Advisory Committee briefing materials (142 pages) in 480ms.", type: "success" },
      { agent: "system", text: "Streaming retrieved documents to LLM Synthesis Context Hub (14,200 tokens).", type: "info" },
      { agent: "synthesis", text: "Orchestrating specialized LLM agents. Mapping therapeutic markers to patent expiration dates...", type: "info" },
      { agent: "synthesis", text: "Synthesis Complete: Highlighted Phase III cognitive improvements and identified overlapping claims on molecular formulations.", type: "success" },
      { agent: "verification", text: "Running double-blind source audit. Verifying data points against raw PDFs...", type: "info" },
      { agent: "verification", text: "Discrepancy resolved: Corrected drug efficacy marker from 24% to 22.8% to match Cohort B official supplement.", type: "warning" },
      { agent: "verification", text: "Reference cross-validation successful. Fact-grounding rate: 100%. Generating certified report...", type: "success" },
      { agent: "system", text: "Aletheon AI Report Certified & Output Ready.", type: "success" }
    ],
    result: {
      title: "Alzheimer's Pipeline & Expiration Risk Brief",
      summary: "High overlap found between active Phase III candidates and expiring formula patents. Promising 22.8% cognitive stabilization in Cohort B, with patent coverage secured until Q3 2031. Low probability of generic entry before 2031 due to pending process-patent extensions.",
      metrics: { confidence: "98.4%", sources: 6, processingTime: "1.42s" }
    }
  },
  {
    id: "glp1",
    label: "GLP-1 Competitive Landscape",
    query: "Extract FDA regulatory risks and market competitors for GLP-1 weight loss therapies.",
    logs: [
      { agent: "system", text: "Initializing Aletheon AI Orchestrator...", type: "info" },
      { agent: "retrieval", text: "Retrieving EMA & FDA safety databases for GLP-1 receptor agonist signals...", type: "info" },
      { agent: "retrieval", text: "Mapped 12 regulatory reports and 5 peer-reviewed journals on GI tolerability.", type: "success" },
      { agent: "synthesis", text: "Analyzing competitor market shares, dosing schedules, and pricing reports...", type: "info" },
      { agent: "synthesis", text: "Synthesized competitive matrix: Injectables vs. Oral formulations (dosing frequency vs compliance).", type: "success" },
      { agent: "verification", text: "Validating clinical event rates against safety dossiers...", type: "info" },
      { agent: "verification", text: "No hallucinations or logical fallacies detected. Fact-grounding rate: 100%. Certified.", type: "success" },
      { agent: "system", text: "Aletheon AI Report Certified & Output Ready.", type: "success" }
    ],
    result: {
      title: "GLP-1 Market Competitor & Safety Assessment",
      summary: "Oral formulations exhibit 14% lower compliance due to gastrointestinal safety reports in Phase II, but have a 30% lower manufacturing cost. Injectables maintain a solid 88% market share lock due to once-weekly dosing convenience and superior weight reduction metrics.",
      metrics: { confidence: "96.1%", sources: 17, processingTime: "1.18s" }
    }
  },
  {
    id: "oncology",
    label: "Oncology Efficacy Claims",
    query: "Cross-verify clinical efficacy claims for newly approved oncology monoclonal antibodies.",
    logs: [
      { agent: "system", text: "Initializing Aletheon AI Orchestrator...", type: "info" },
      { agent: "retrieval", text: "Scanning global clinical registries (ASCO transcripts, Lancet Oncology, ESMO briefings)...", type: "info" },
      { agent: "retrieval", text: "Located primary publications of Keynote-X trials and 3 competitor patent portfolios.", type: "success" },
      { agent: "synthesis", text: "Aggregating Progression-Free Survival (PFS) hazard ratios across multi-center trials...", type: "info" },
      { agent: "synthesis", text: "PFS Hazard Ratio (HR) consolidated at 0.62 (95% CI, 0.51 to 0.74).", type: "success" },
      { agent: "verification", text: "Auditing Hazard Ratio claims against raw forest plot figures from ESMO 2025 presentation...", type: "info" },
      { agent: "verification", text: "Corrected forest plot confidence interval mapping from 0.52 to 0.51.", type: "warning" },
      { agent: "verification", text: "Discrepancy corrected. Efficacy metrics verified against supplementary appendices.", type: "success" },
      { agent: "system", text: "Aletheon AI Report Certified & Output Ready.", type: "success" }
    ],
    result: {
      title: "Oncology Monoclonal Antibody PFS Assessment",
      summary: "Consolidated Progression-Free Survival (PFS) Hazard Ratio stands at 0.62. Efficacy validation shows high correlation with PD-L1 expression levels (>50% TPS). Regulatory safety profiles align with class expectations with mild adverse occurrences.",
      metrics: { confidence: "99.1%", sources: 9, processingTime: "1.65s" }
    }
  }
];

export function InteractiveTerminal() {
  const [selectedQuery, setSelectedQuery] = useState(SAMPLE_QUERIES[0]);
  const [logs, setLogs] = useState<LogMessage[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [activeAgent, setActiveAgent] = useState<"retrieval" | "synthesis" | "verification" | "idle">("idle");
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  const runPipeline = async () => {
    setIsRunning(true);
    setIsCompleted(false);
    setLogs([]);
    
    const queryLogs = selectedQuery.logs;
    const now = () => {
      const d = new Date();
      return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}:${d.getSeconds().toString().padStart(2, "0")}.${(d.getMilliseconds() / 10).toFixed(0).padStart(2, "0")}`;
    };

    for (let i = 0; i < queryLogs.length; i++) {
      const step = queryLogs[i];
      
      // Update active agent visually
      if (step.agent === "retrieval") setActiveAgent("retrieval");
      else if (step.agent === "synthesis") setActiveAgent("synthesis");
      else if (step.agent === "verification") setActiveAgent("verification");
      else setActiveAgent("idle");

      // Simulate network/thinking delay
      const delay = step.type === "warning" ? 1500 : step.agent === "system" ? 400 : 1000;
      await new Promise((resolve) => setTimeout(resolve, delay));

      setLogs((prev) => [
        ...prev,
        {
          agent: step.agent as LogMessage["agent"],
          text: step.text,
          type: step.type as LogMessage["type"],
          timestamp: now(),
        }
      ]);
    }

    setActiveAgent("idle");
    setIsRunning(false);
    setIsCompleted(true);
  };

  const resetConsole = () => {
    setLogs([]);
    setIsRunning(false);
    setIsCompleted(false);
    setActiveAgent("idle");
  };

  return (
    <div id="terminal-section" className="bg-[#0E0E0E] border border-ink rounded-none overflow-hidden shadow-2xl flex flex-col md:flex-row h-[580px] max-w-5xl mx-auto">
      {/* Sidebar Controls */}
      <div className="w-full md:w-80 bg-black/90 p-6 border-b md:border-b-0 md:border-r border-ink flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-accent/10 border border-accent/20 rounded-none text-accent">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="serif font-bold text-slate-100 text-sm tracking-wide">ALETHEON AI</h3>
              <p className="font-mono text-[9px] text-accent tracking-widest uppercase">MULTI-AGENT PLATFORM</p>
            </div>
          </div>

          <p className="text-xs text-slate-400 mb-5 leading-relaxed font-sans">
            Satvik's flagship startup product is an end-to-end pharmaceutical intelligence system. Select a query below to simulate the multi-agent LLM analysis.
          </p>

          <div className="space-y-2 mb-6">
            <span className="font-mono text-[8px] text-accent block uppercase tracking-widest font-black">Select Research Task</span>
            {SAMPLE_QUERIES.map((q) => (
              <button
                key={q.id}
                id={`query-btn-${q.id}`}
                disabled={isRunning}
                onClick={() => {
                  setSelectedQuery(q);
                  resetConsole();
                }}
                className={`w-full text-left text-xs p-3 rounded-none border transition-all duration-200 flex flex-col gap-1 cursor-pointer ${
                  selectedQuery.id === q.id
                    ? "bg-accent/10 border-accent/30 text-accent"
                    : "border-ink bg-black/40 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                <span className="font-bold font-sans">{q.label}</span>
                <span className="font-mono text-[10px] text-slate-500 truncate w-full">{q.query}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {/* Agent Activity Indicators */}
          <div className="grid grid-cols-3 gap-2 py-3 border-t border-ink">
            <div className="flex flex-col items-center justify-center">
              <Server className={`w-4 h-4 mb-1 transition-colors duration-300 ${activeAgent === "retrieval" ? "text-accent animate-pulse" : "text-slate-700"}`} />
              <span className="font-mono text-[8px] text-slate-500">RETRIEVAL</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <Bot className={`w-4 h-4 mb-1 transition-colors duration-300 ${activeAgent === "synthesis" ? "text-accent animate-pulse" : "text-slate-700"}`} />
              <span className="font-mono text-[8px] text-slate-500">SYNTHESIS</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <ShieldCheck className={`w-4 h-4 mb-1 transition-colors duration-300 ${activeAgent === "verification" ? "text-accent animate-pulse" : "text-slate-700"}`} />
              <span className="font-mono text-[8px] text-slate-500">VERIFIER</span>
            </div>
          </div>

          <div className="flex gap-2">
            {!isRunning && !isCompleted ? (
              <button
                id="run-pipeline-btn"
                onClick={runPipeline}
                className="flex-1 bg-accent hover:bg-yellow-500 text-black font-mono font-bold py-2.5 px-4 rounded-none text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Run Pipeline
              </button>
            ) : (
              <button
                id="reset-pipeline-btn"
                onClick={resetConsole}
                className="flex-1 bg-black hover:bg-neutral-900 text-slate-300 font-mono font-bold py-2.5 px-4 rounded-none border border-ink text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Console
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Terminal Output */}
      <div className="flex-1 bg-black/45 p-5 flex flex-col justify-between font-mono relative">
        <div className="flex items-center justify-between border-b border-ink pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-accent" />
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Aletheon Orchestration Logs</span>
          </div>
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-none bg-neutral-800" />
            <div className="w-2 h-2 rounded-none bg-neutral-800" />
            <div className="w-2 h-2 rounded-none bg-accent animate-pulse" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-2 text-[11px] scrollbar-thin">
          {logs.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-slate-600 gap-3">
              <Terminal className="w-8 h-8 text-neutral-800" />
              <p className="text-xs font-mono text-slate-500 text-center">Console Idle. Press &quot;Run Pipeline&quot; to begin LLM orchestration.</p>
              <div className="text-[10px] bg-black/80 px-4 py-2 rounded-none border border-ink mt-1 max-w-sm text-center">
                <span className="text-accent font-bold">Query:</span> <span className="text-slate-500">&quot;{selectedQuery.query}&quot;</span>
              </div>
            </div>
          )}

          <AnimatePresence initial={false}>
            {logs.map((log, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.15 }}
                className={`p-2.5 rounded-none border ${
                  log.agent === "system"
                    ? "bg-black border-ink text-slate-300"
                    : log.agent === "retrieval"
                    ? "bg-[#0E0E0E] border-ink text-yellow-100"
                    : log.agent === "synthesis"
                    ? "bg-[#0E0E0E] border-ink text-yellow-100"
                    : "bg-[#0E0E0E] border-ink text-yellow-200"
                } ${log.type === "warning" ? "border-accent/40 text-accent bg-accent/5" : ""}`}
              >
                <div className="flex items-start gap-2">
                  <span className="text-slate-600 font-normal shrink-0">[{log.timestamp}]</span>
                  <div className="flex gap-1.5 shrink-0">
                    <span className="font-bold text-accent">
                      {log.agent.toUpperCase()}
                    </span>
                    <span>•</span>
                  </div>
                  <span className="flex-1 leading-relaxed whitespace-pre-wrap">{log.text}</span>
                  {log.type === "warning" && <AlertTriangle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5 animate-bounce" />}
                  {log.type === "success" && <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={logEndRef} />
        </div>

        {/* Certified Report Display Box */}
        <AnimatePresence>
          {isCompleted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              className="mt-4 bg-black p-4 rounded-none border border-accent/30 shadow-[0_4px_24px_rgba(234,179,8,0.03)]"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-accent" />
                  <h4 className="serif font-bold text-xs text-slate-200 tracking-wide">{selectedQuery.result.title}</h4>
                </div>
                <span className="font-mono text-[8px] bg-accent/15 text-accent px-2 py-0.5 rounded-none border border-accent/25 font-bold uppercase tracking-widest">
                  Verified Report
                </span>
              </div>
              <p className="text-slate-400 font-sans text-xs leading-relaxed mb-3">
                {selectedQuery.result.summary}
              </p>
              <div className="flex items-center gap-6 border-t border-ink pt-2 text-[10px]">
                <div className="flex gap-1">
                  <span className="text-slate-600">Accuracy:</span>
                  <span className="text-accent font-semibold">{selectedQuery.result.metrics.confidence}</span>
                </div>
                <div className="flex gap-1">
                  <span className="text-slate-600">Grounding Sources:</span>
                  <span className="text-accent/80 font-semibold">{selectedQuery.result.metrics.sources} raw docs</span>
                </div>
                <div className="flex gap-1">
                  <span className="text-slate-600">Latency:</span>
                  <span className="text-accent/70 font-semibold">{selectedQuery.result.metrics.processingTime}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
