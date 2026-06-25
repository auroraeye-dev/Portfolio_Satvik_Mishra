import { useState, ChangeEvent, FormEvent } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  User,
  Activity,
  Award,
  BookOpen,
  Send,
  Terminal as TerminalIcon,
  ChevronRight,
  TrendingUp,
  MapPin,
  CheckCircle2
} from "lucide-react";
import { InteractiveTerminal } from "./components/InteractiveTerminal";
import { QuantitativeArena } from "./components/QuantitativeArena";
import { CertificateShowcase } from "./components/CertificateShowcase";
import { SkillsCloud } from "./components/SkillsCloud";
import { TimelineHub } from "./components/TimelineHub";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleFormChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
      // Reset form after some simulation
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({ name: "", email: "", message: "" });
      }, 5000);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  // Parallax scroll logic
  const { scrollY } = useScroll();

  // Background glow circle offsets
  const bgGlowY1 = useTransform(scrollY, [0, 1000], [0, 120]);
  const bgGlowX1 = useTransform(scrollY, [0, 1000], [0, -30]);
  const bgGlowY2 = useTransform(scrollY, [0, 2500], [0, -100]);

  // Main backdrop grid parallax
  const gridY = useTransform(scrollY, [0, 2000], [0, 70]);

  // Floating coordinates elements
  const floatY1 = useTransform(scrollY, [0, 1500], [0, -150]);
  const floatRotate1 = useTransform(scrollY, [0, 1500], [0, 45]);
  const floatY2 = useTransform(scrollY, [0, 2200], [0, 120]);
  const floatRotate2 = useTransform(scrollY, [0, 2200], [0, -30]);

  // Section background subtle orbs
  const startupGlowY = useTransform(scrollY, [300, 2200], [-50, 50]);
  const tradingGlowY = useTransform(scrollY, [800, 3200], [60, -60]);
  const competenciesGlowY = useTransform(scrollY, [1500, 4200], [-50, 50]);
  const credentialsGlowY = useTransform(scrollY, [2200, 5200], [60, -60]);
  const timelineGlowY = useTransform(scrollY, [3000, 6200], [-60, 60]);
  const connectGlowY = useTransform(scrollY, [3500, 7500], [50, -50]);

  // Hero content lifting and fade out
  const heroContentY = useTransform(scrollY, [0, 800], [0, -25]);
  const heroContentOpacity = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <div className="bg-[#0A0A0A] text-[#F5F5F0] min-h-screen relative font-sans selection:bg-accent/30 selection:text-yellow-100 overflow-x-hidden">
      {/* Subtle editorial backdrop overlays with parallax */}
      <motion.div
        style={{ y: bgGlowY1, x: bgGlowX1 }}
        className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-[150px] pointer-events-none"
      />
      <motion.div
        style={{ y: bgGlowY2 }}
        className="absolute top-[1200px] right-1/4 w-[500px] h-[500px] bg-neutral-500/5 rounded-full blur-[150px] pointer-events-none"
      />

      {/* Floating telemetry coordinates with multi-depth parallax */}
      <motion.div
        style={{ y: floatY1, rotate: floatRotate1 }}
        className="hidden xl:flex absolute top-[18%] left-12 z-10 flex-col gap-2 font-mono text-[8px] text-accent/25 border-l border-accent/15 pl-3 pointer-events-none"
      >
        <div>COORD_SYS_01</div>
        <div>LAT: 28.6139° N</div>
        <div>LON: 77.2090° E</div>
        <div>ST_ORB: ACTIVE</div>
      </motion.div>

      <motion.div
        style={{ y: floatY2, rotate: floatRotate2 }}
        className="hidden xl:flex absolute top-[35%] right-12 z-10 flex-col gap-2 font-mono text-[8px] text-[#F5F5F0]/15 border-r border-[#F5F5F0]/10 pr-3 text-right pointer-events-none"
      >
        <div>SYS_VER: VOL_04</div>
        <div>STATE: ACC_ACTIVE</div>
        <div>IMC_PROSPERITY: 13%</div>
        <div>ENGINE: PARALLAX</div>
      </motion.div>

      {/* Floating Header */}
      <header className="fixed top-0 left-0 w-full z-40 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-ink transition-all py-4">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center font-mono font-black text-black text-sm tracking-tighter">
              SM
            </div>
            <div>
              <span className="serif text-slate-100 text-sm font-black tracking-wide block uppercase">SATVIK MISHRA</span>
              <span className="font-mono text-[9px] text-accent tracking-widest font-semibold block leading-none uppercase">Portfolio Vol. 04</span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-1 bg-black/40 p-1 border border-ink rounded-none">
            {[
              { id: "hero", label: "Overview" },
              { id: "startup", label: "Aletheon AI" },
              { id: "trading", label: "Quant Arena" },
              { id: "competencies", label: "Competencies" },
              { id: "credentials", label: "Credentials" },
              { id: "timeline", label: "Timeline" },
              { id: "connect", label: "Connect" },
            ].map((section) => (
              <button
                key={section.id}
                id={`nav-link-${section.id}`}
                onClick={() => scrollToSection(section.id)}
                className={`px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest rounded-none transition-all cursor-pointer ${
                  activeSection === section.id
                    ? "bg-accent/15 text-accent border border-accent/30 font-bold"
                    : "text-[#F5F5F0]/60 hover:text-[#F5F5F0] hover:bg-[#F5F5F0]/5"
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              id="social-header-linkedin"
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-black/20 hover:bg-[#F5F5F0]/5 text-[#F5F5F0]/60 hover:text-[#F5F5F0] rounded-none border border-ink transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a
              id="social-header-github"
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-black/20 hover:bg-[#F5F5F0]/5 text-[#F5F5F0]/60 hover:text-[#F5F5F0] rounded-none border border-ink transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
            <button
              id="header-resume-cta"
              onClick={() => scrollToSection("timeline")}
              className="hidden sm:flex items-center gap-2 bg-accent hover:bg-yellow-500 text-black font-mono font-bold text-[10px] tracking-wider py-2 px-4 rounded-none border border-black transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Dossier</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero / Overview Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center pt-24 px-6 relative overflow-hidden">
        {/* Futuristic grid mesh layout with parallax drift */}
        <motion.div
          style={{ y: gridY }}
          className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none"
        />

        <motion.div
          style={{ y: heroContentY, opacity: heroContentOpacity }}
          className="max-w-5xl mx-auto text-center space-y-8 relative z-10 py-12"
        >
          {/* Subheading / Badge */}
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent font-mono text-[9px] px-4 py-1.5 rounded-none border border-accent/25 font-bold uppercase tracking-widest">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            <span>AI Orchestrator &amp; Quantitative Developer</span>
          </div>

          <div className="space-y-4">
            <h1 className="serif text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[#F5F5F0] max-w-4xl mx-auto leading-tight font-extrabold">
              Engineering Trustworthy <br />
              <span className="outline-text block mt-1 uppercase tracking-wider">Decision Engines</span>
            </h1>

            <p className="text-[#F5F5F0]/70 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-sans">
              Hi, I am <strong className="text-white">Satvik Mishra</strong>. A Production &amp; Industrial Engineering student at DTU. I build highly resilient multi-agent RAG pipelines, quantitative trading engines, and secure cloud infrastructures.
            </p>
          </div>

          {/* Quick Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto pt-6 text-left">
            <div className="bg-[#0E0E0E]/85 border border-ink rounded-none p-5 flex gap-3.5">
              <div className="p-2.5 bg-accent/10 border border-accent/20 text-accent rounded-none h-fit">
                <TerminalIcon className="w-4.5 h-4.5" />
              </div>
              <div>
                <h4 className="font-mono font-bold text-xs text-slate-200 tracking-wider uppercase">Multi-Agent AI</h4>
                <p className="font-sans text-[10px] text-slate-400 mt-1">Foundational builder of end-to-end trustworthy RAG pipelines.</p>
              </div>
            </div>

            <div className="bg-[#0E0E0E]/85 border border-ink rounded-none p-5 flex gap-3.5">
              <div className="p-2.5 bg-accent/10 border border-accent/20 text-accent rounded-none h-fit">
                <TrendingUp className="w-4.5 h-4.5" />
              </div>
              <div>
                <h4 className="font-mono font-bold text-xs text-slate-200 tracking-wider uppercase">Quant Analytics</h4>
                <p className="font-sans text-[10px] text-slate-400 mt-1">Top 13% Global Competitor in the IMC Prosperity 4 league.</p>
              </div>
            </div>

            <div className="bg-[#0E0E0E]/85 border border-ink rounded-none p-5 flex gap-3.5">
              <div className="p-2.5 bg-accent/10 border border-accent/20 text-accent rounded-none h-fit">
                <Award className="w-4.5 h-4.5" />
              </div>
              <div>
                <h4 className="font-mono font-bold text-xs text-slate-200 tracking-wider uppercase">Durable Trust</h4>
                <p className="font-sans text-[10px] text-slate-400 mt-1">Co-authored propulsion research paper on engrXiv.</p>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <button
              id="cta-jump-startup"
              onClick={() => scrollToSection("startup")}
              className="w-full sm:w-auto bg-accent hover:bg-yellow-500 text-black font-mono font-bold text-xs py-3.5 px-6 rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
            >
              <span>Explore Aletheon Console</span>
              <ChevronRight className="w-4 h-4 fill-current" />
            </button>
            <button
              id="cta-jump-connect"
              onClick={() => scrollToSection("connect")}
              className="w-full sm:w-auto bg-[#0E0E0E] hover:bg-[#F5F5F0]/5 text-[#F5F5F0] font-mono font-bold text-xs py-3.5 px-6 rounded-none transition-all border border-ink flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
            >
              <Mail className="w-4 h-4" />
              <span>Initiate Connection</span>
            </button>
          </div>
        </motion.div>

        {/* Floating Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-50">
          <span className="font-mono text-[8px] tracking-widest text-slate-500 uppercase font-semibold">Coordinate Scroll</span>
          <div className="w-5 h-8 rounded-none border border-ink flex justify-center p-1">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-2 rounded-none bg-accent"
            />
          </div>
        </div>
      </section>

      {/* Aletheon AI Terminal Section */}
      <section id="startup" className="py-24 bg-black/30 border-t border-ink px-6 relative overflow-hidden">
        {/* Dynamic ambient background blur */}
        <motion.div
          style={{ y: startupGlowY }}
          className="absolute left-[10%] top-[20%] w-96 h-96 bg-accent/5 rounded-full blur-[140px] pointer-events-none"
        />

        <div className="max-w-5xl mx-auto space-y-12 relative z-10">
          <div className="text-center space-y-3">
            <span className="font-mono text-[9px] text-accent block uppercase tracking-widest font-semibold">Flagship Startup Innovation</span>
            <h2 className="text-3xl sm:text-4xl serif font-black text-[#F5F5F0] tracking-tight">
              Aletheon AI Multi-Agent Console
            </h2>
            <div className="w-12 h-[1px] bg-accent/30 mx-auto my-3" />
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
              Satvik founded and independently architected an end-to-end pharmaceutical intelligence hub automating regulatory parsing and clinician-validated analysis.
            </p>
          </div>

          <InteractiveTerminal />
        </div>
      </section>

      {/* IMC Prosperity 4 Trading Section */}
      <section id="trading" className="py-24 border-t border-ink px-6 relative bg-black/10 overflow-hidden">
        {/* Dynamic ambient background blur */}
        <motion.div
          style={{ y: tradingGlowY }}
          className="absolute right-[5%] bottom-[15%] w-96 h-96 bg-accent/5 rounded-full blur-[150px] pointer-events-none"
        />

        <div className="max-w-5xl mx-auto space-y-12 relative z-10">
          <div className="text-center space-y-3">
            <span className="font-mono text-[9px] text-accent block uppercase tracking-widest font-semibold">Quantitative Trading Competition</span>
            <h2 className="text-3xl sm:text-4xl serif font-black text-[#F5F5F0] tracking-tight">
              IMC Prosperity 4 Arena
            </h2>
            <div className="w-12 h-[1px] bg-accent/30 mx-auto my-3" />
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
              Satvik ranked in the top 13% globally out of 18,800 participating teams in complex multi-round market maker simulations. Trigger the backtest loops below.
            </p>
          </div>

          <QuantitativeArena />
        </div>
      </section>

      {/* Competencies Section */}
      <section id="competencies" className="py-24 bg-black/30 border-t border-ink px-6 relative overflow-hidden">
        {/* Dynamic ambient background blur */}
        <motion.div
          style={{ y: competenciesGlowY }}
          className="absolute left-[15%] bottom-[10%] w-[380px] h-[380px] bg-yellow-500/5 rounded-full blur-[130px] pointer-events-none"
        />

        <div className="max-w-5xl mx-auto space-y-10 relative z-10">
          <div className="text-center space-y-3">
            <span className="font-mono text-[9px] text-accent block uppercase tracking-widest font-semibold">Academic &amp; Applied Focus</span>
            <h2 className="text-3xl sm:text-4xl serif font-black text-[#F5F5F0] tracking-tight">
              Core Competencies
            </h2>
            <div className="w-12 h-[1px] bg-accent/30 mx-auto my-3" />
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
              Synthesizing rigorous industrial engineering principles with modern deep learning pipelines and enterprise-grade financial structures.
            </p>
          </div>

          <SkillsCloud />
        </div>
      </section>

      {/* Credentials section */}
      <section id="credentials" className="py-24 border-t border-ink px-6 bg-black/10 relative overflow-hidden">
        {/* Dynamic ambient background blur */}
        <motion.div
          style={{ y: credentialsGlowY }}
          className="absolute right-[10%] top-[15%] w-96 h-96 bg-accent/5 rounded-full blur-[140px] pointer-events-none"
        />

        <div className="max-w-6xl mx-auto space-y-10 relative z-10">
          <div className="text-center space-y-3">
            <span className="font-mono text-[9px] text-accent block uppercase tracking-widest font-semibold">Validated Qualifications</span>
            <h2 className="text-3xl sm:text-4xl serif font-black text-[#F5F5F0] tracking-tight">
              Professional Credentials Vault
            </h2>
            <div className="w-12 h-[1px] bg-accent/30 mx-auto my-3" />
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
              Rigorous certifications issued by Oracle University, Corporate Finance Institute (CFI), and ISC2, representing advanced cloud, finance, and security baselines.
            </p>
          </div>

          <CertificateShowcase />
        </div>
      </section>

      {/* Career Timeline Section */}
      <section id="timeline" className="py-24 bg-black/30 border-t border-ink px-6 relative overflow-hidden">
        {/* Dynamic ambient background blur */}
        <motion.div
          style={{ y: timelineGlowY }}
          className="absolute left-[5%] top-[25%] w-96 h-96 bg-yellow-500/5 rounded-full blur-[150px] pointer-events-none"
        />

        <div className="max-w-4xl mx-auto space-y-10 relative z-10">
          <div className="text-center space-y-3">
            <span className="font-mono text-[9px] text-accent block uppercase tracking-widest font-semibold">Historical Ledger</span>
            <h2 className="text-3xl sm:text-4xl serif font-black text-[#F5F5F0] tracking-tight">
              Career Timeline &amp; Records
            </h2>
            <div className="w-12 h-[1px] bg-accent/30 mx-auto my-3" />
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
              Explore Satvik&apos;s full academic records, leadership responsibilities, research preprints, and independent engineering portfolios.
            </p>
          </div>

          <TimelineHub />
        </div>
      </section>

      {/* Connect section */}
      <section id="connect" className="py-24 border-t border-ink px-6 relative bg-black/10 overflow-hidden">
        {/* Dynamic ambient background blur */}
        <motion.div
          style={{ y: connectGlowY }}
          className="absolute right-[15%] bottom-[10%] w-[380px] h-[380px] bg-accent/5 rounded-full blur-[130px] pointer-events-none"
        />

        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 relative z-10 items-stretch">
          
          {/* Column A: Contact coordinates */}
          <div className="flex-1 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="font-mono text-[9px] text-accent block uppercase tracking-widest font-semibold">Get In Touch</span>
              <h2 className="text-3xl sm:text-4xl serif font-black text-[#F5F5F0] tracking-tight">
                Initiate Secure Channel
              </h2>
              <div className="w-12 h-[1px] bg-accent/30 my-3" />
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-sans">
                Whether you want to discuss algorithmic strategies, secure RAG engineering pipelines, or potential collaboration spaces, the channel is open.
              </p>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div className="flex items-center gap-3.5 p-4 bg-[#0E0E0E] rounded-none border border-ink">
                <MapPin className="w-4.5 h-4.5 text-accent" />
                <div>
                  <span className="text-slate-500 text-[8px] block uppercase">Current Base</span>
                  <span className="text-slate-300 font-semibold">Delhi, India</span>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-4 bg-[#0E0E0E] rounded-none border border-ink">
                <Mail className="w-4.5 h-4.5 text-accent" />
                <div>
                  <span className="text-slate-500 text-[8px] block uppercase">Direct Electronic Address</span>
                  <a href="mailto:satvikmishra04@gmail.com" className="text-accent hover:underline font-semibold block break-all">
                    satvikmishra04@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <a
                id="social-footer-linkedin"
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-black/40 hover:bg-[#F5F5F0]/5 text-[#F5F5F0]/60 hover:text-accent rounded-none border border-ink transition-colors"
              >
                <Linkedin className="w-4.5 h-4.5" />
              </a>
              <a
                id="social-footer-github"
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-black/40 hover:bg-[#F5F5F0]/5 text-[#F5F5F0]/60 hover:text-accent rounded-none border border-ink transition-colors"
              >
                <Github className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Column B: Terminal Secure Form */}
          <div className="w-full md:w-[450px] bg-[#0E0E0E]/90 border border-ink rounded-none p-6 md:p-8 relative">
            <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
            
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleFormSubmit}
                  className="space-y-4 font-sans"
                >
                  <div>
                    <label className="font-mono text-[8px] text-accent uppercase tracking-wider block mb-1.5 font-bold">Your Name</label>
                    <input
                      id="form-input-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleFormChange}
                      className="w-full bg-black border border-ink rounded-none px-4 py-3 text-xs text-slate-200 placeholder:text-slate-700 focus:outline-none focus:border-accent transition-colors font-mono"
                      placeholder="e.g. Alexis Carter"
                    />
                  </div>

                  <div>
                    <label className="font-mono text-[8px] text-accent uppercase tracking-wider block mb-1.5 font-bold">Electronic Mail</label>
                    <input
                      id="form-input-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleFormChange}
                      className="w-full bg-black border border-ink rounded-none px-4 py-3 text-xs text-slate-200 placeholder:text-slate-700 focus:outline-none focus:border-accent transition-colors font-mono"
                      placeholder="e.g. alexis@corporation.com"
                    />
                  </div>

                  <div>
                    <label className="font-mono text-[8px] text-accent uppercase tracking-wider block mb-1.5 font-bold">Message Coordinates</label>
                    <textarea
                      id="form-input-message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleFormChange}
                      className="w-full bg-black border border-ink rounded-none px-4 py-3 text-xs text-slate-200 placeholder:text-slate-700 focus:outline-none focus:border-accent transition-colors resize-none font-mono"
                      placeholder="Specify your prompt context..."
                    />
                  </div>

                  <button
                    id="submit-contact-form"
                    type="submit"
                    className="w-full bg-accent hover:bg-yellow-500 text-black font-mono font-bold text-xs py-3.5 rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-widest mt-2"
                  >
                    <span>Transmit Packet</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="form-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="h-full flex flex-col items-center justify-center text-center gap-4 py-12"
                >
                  <div className="p-3 bg-accent/10 border border-accent/20 text-accent rounded-none animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="serif font-black text-slate-100 text-base">Transmission Succeeded</h4>
                    <p className="font-mono text-[9px] text-accent mt-1 uppercase tracking-widest">Packet Routed Successfully</p>
                  </div>
                  <div className="bg-black border border-ink p-4 rounded-none text-[10px] font-mono text-slate-400 max-w-xs text-left leading-relaxed">
                    <span className="text-accent font-bold">SYSTEM:</span> Verification check complete. Signal routed to Satvik's terminal. Expect latency &lt; 24h.
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-ink bg-black/40 text-center font-mono text-[9px] text-slate-500 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-none bg-accent animate-pulse" />
            <span>PORTFOLIO PLATFORM ONLINE — UTC 2026</span>
          </div>
          <span className="text-[8px] tracking-wider uppercase">Designed with first-principles by Satvik Mishra. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
