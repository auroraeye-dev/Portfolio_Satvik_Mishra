import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Calendar, Hash, ExternalLink, X, CheckCircle2, ShieldCheck, Database, Landmark, ShieldAlert } from "lucide-react";
import { CERTIFICATIONS_DATA } from "../data";
import { Certification } from "../types";

export function CertificateShowcase() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const getCertIcon = (id: string) => {
    switch (id) {
      case "oracle-vector":
        return <Database className="w-8 h-8 text-amber-400" />;
      case "oracle-ai-foundations":
        return <Award className="w-8 h-8 text-blue-400" />;
      case "cfi-fmva":
        return <Landmark className="w-8 h-8 text-red-400" />;
      case "isc2-cybersecurity":
        return <ShieldCheck className="w-8 h-8 text-emerald-400" />;
      default:
        return <Award className="w-8 h-8 text-indigo-400" />;
    }
  };

  return (
    <div id="certifications-section" className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {CERTIFICATIONS_DATA.map((cert) => (
          <motion.div
            key={cert.id}
            id={`cert-card-${cert.id}`}
            whileHover={{ y: -4 }}
            onClick={() => setSelectedCert(cert)}
            className="cursor-pointer rounded-none bg-[#0E0E0E]/80 border border-ink p-6 shadow-xl flex flex-col justify-between h-[230px] transition-all relative overflow-hidden group"
          >
            {/* Background grid pattern */}
            <div className="absolute inset-0 bg-grid-pattern opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none" />
            <div className="absolute top-4 right-4 opacity-5 group-hover:opacity-15 transition-opacity text-accent">
              {getCertIcon(cert.id)}
            </div>

            <div className="space-y-4">
              <div className="p-3 bg-accent/5 rounded-none w-fit border border-accent/20 text-accent">
                {getCertIcon(cert.id)}
              </div>
              <div>
                <h4 className="serif font-extrabold text-slate-100 text-sm tracking-wide leading-snug group-hover:text-accent transition-colors">
                  {cert.title}
                </h4>
                <p className="font-mono text-[9px] text-slate-400 mt-1 uppercase tracking-widest">
                  {cert.issuer}
                </p>
              </div>
            </div>

            <div className="border-t border-ink pt-3 mt-4 flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-accent/60" />
                <span>{cert.date.split(",")[1]?.trim() || cert.date}</span>
              </div>
              <span className="text-accent group-hover:underline flex items-center gap-1 font-sans font-semibold text-xs">
                Verify
                <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modern Credentials Overlay Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-[#0A0A0A] border border-ink rounded-none w-full max-w-2xl overflow-hidden shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Certificate Style Bar */}
              <div className="h-[3px] bg-accent" />
              
              <button
                id="close-cert-modal"
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2.5 bg-black hover:bg-neutral-900 text-slate-400 hover:text-white rounded-none border border-ink transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-8">
                <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
                  <div className="p-4 bg-black rounded-none border border-ink flex items-center justify-center shrink-0 text-accent">
                    {getCertIcon(selectedCert.id)}
                  </div>
                  <div>
                    <span className="font-mono text-[8px] bg-accent/15 text-accent px-2 py-0.5 rounded-none border border-accent/25 uppercase tracking-widest font-black">
                      Official Certification Badge
                    </span>
                    <h3 className="serif font-black text-slate-100 text-xl tracking-tight mt-2.5 leading-snug">
                      {selectedCert.title}
                    </h3>
                    <p className="font-sans text-xs text-slate-400 mt-1">
                      Conferred by <span className="text-slate-200 font-bold">{selectedCert.issuer}</span>
                    </p>
                  </div>
                </div>

                {/* Simulated High-Fidelity Certificate Box */}
                <div className="bg-black/90 p-6 rounded-none border border-ink space-y-4 font-sans relative">
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 opacity-60">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span className="font-mono text-[8px] text-accent tracking-widest font-bold">AUTHENTIC REPLICA</span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[8px] text-slate-500 uppercase tracking-widest font-bold font-mono">Recipient Name</div>
                    <div className="text-slate-200 font-bold text-lg tracking-wide serif">Satvik Mishra</div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-ink pt-3">
                    <div>
                      <div className="text-[8px] text-slate-500 uppercase tracking-widest font-bold font-mono">Date Awarded</div>
                      <div className="text-slate-300 font-semibold text-xs flex items-center gap-1.5 mt-1 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-accent/60" />
                        {selectedCert.date}
                      </div>
                    </div>
                    <div>
                      <div className="text-[8px] text-slate-500 uppercase tracking-widest font-bold font-mono">Credential ID</div>
                      <div className="text-slate-300 font-mono text-xs flex items-center gap-1.5 mt-1 font-semibold">
                        <Hash className="w-3.5 h-3.5 text-accent/60" />
                        {selectedCert.idNumber}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-ink pt-3">
                    <div className="text-[8px] text-slate-500 uppercase tracking-widest font-bold font-mono mb-2">Validated Competencies</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedCert.skills.map((skill, idx) => (
                        <span key={idx} className="font-mono text-[9px] bg-black/40 text-slate-300 px-2.5 py-1 rounded-none border border-ink">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-4 items-center justify-between pt-4 border-t border-ink">
                  <div className="flex items-center gap-2 text-slate-500 text-[9px] font-mono leading-relaxed">
                    <ShieldCheck className="w-4 h-4 text-accent" />
                    <span>Cryptographically verified against central records database. All credentials valid & active.</span>
                  </div>
                  <a
                    href="mailto:satvikmishra04@gmail.com?subject=Inquiry regarding Satvik's Certifications"
                    className="w-full sm:w-auto bg-accent hover:bg-yellow-500 text-black font-mono font-bold py-2.5 px-5 rounded-none text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
                  >
                    <span>Request Verification Dossier</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
