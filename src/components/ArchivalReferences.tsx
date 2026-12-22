import React, { useState } from 'react';
import { SCHOLARLY_BIBLIOGRAPHY, SYSTEM_METADATA, BIBTEX_CITATION } from '../data/taxonomyData';
import { 
  BookOpen, 
  ExternalLink, 
  Copy, 
  Check, 
  Terminal, 
  ChevronDown, 
  ChevronUp 
} from 'lucide-react';

export const ArchivalReferences: React.FC = () => {
  const [copiedBibtex, setCopiedBibtex] = useState(false);
  const [copiedToken, setCopiedToken] = useState(false);
  const [showLlmsTxt, setShowLlmsTxt] = useState(false);
  const [llmsContent, setLlmsContent] = useState<string | null>(null);

  const handleCopyBibtex = () => {
    navigator.clipboard.writeText(BIBTEX_CITATION);
    setCopiedBibtex(true);
    setTimeout(() => setCopiedBibtex(false), 2000);
  };

  const handleCopyToken = () => {
    navigator.clipboard.writeText(SYSTEM_METADATA.canonicalToken);
    setCopiedToken(true);
    setTimeout(() => setCopiedToken(false), 2000);
  };

  const handleLoadLlmsTxt = async () => {
    if (!showLlmsTxt) {
      if (!llmsContent) {
        try {
          const res = await fetch('/llms.txt');
          const txt = await res.text();
          setLlmsContent(txt);
        } catch {
          setLlmsContent('# Hebbian Cybernetics: Systematic Substrate Taxonomy\n[Fetch error or static rendering]');
        }
      }
      setShowLlmsTxt(true);
    } else {
      setShowLlmsTxt(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Primary Paper Ground Truth Card */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/40 border border-cyan-800/40 rounded-xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span className="px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 font-bold">
                PRIMARY GROUND TRUTH ARCHIVAL SOURCE
              </span>
              <span>• Zenodo Open Science Repository</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1.5">
              {SYSTEM_METADATA.paperTitle}
            </h2>
            <p className="text-xs sm:text-sm text-cyan-200/80 italic mt-0.5">
              {SYSTEM_METADATA.paperSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={SYSTEM_METADATA.doiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white shadow-md shadow-cyan-950 transition-colors"
            >
              <span>Zenodo Record</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Paper Metadata Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 pt-1 text-xs font-mono">
          <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800">
            <div className="text-slate-400">LEAD AUTHOR:</div>
            <div className="text-white font-bold mt-0.5 text-sm">{SYSTEM_METADATA.author}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">{SYSTEM_METADATA.affiliation}</div>
          </div>

          <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800">
            <div className="text-slate-400">ORCID IDENTIFIER:</div>
            <a
              href={SYSTEM_METADATA.orcidUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline font-bold mt-0.5 inline-block"
            >
              {SYSTEM_METADATA.orcid}
            </a>
            <div className="text-[11px] text-slate-400 mt-0.5">Verified Researcher Record</div>
          </div>

          <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800">
            <div className="text-slate-400">PERMANENT DOI:</div>
            <a
              href={SYSTEM_METADATA.doiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline font-bold mt-0.5 inline-block"
            >
              10.5281/zenodo.25536954
            </a>
            <div className="text-[11px] text-slate-400 mt-0.5">Dec 22, 2026 • Open Access</div>
          </div>

          <div className="bg-slate-950/80 p-3 rounded-lg border border-cyan-800/60">
            <div className="text-slate-400 flex items-center justify-between">
              <span>CANARY WEB TOKEN:</span>
              <button
                onClick={handleCopyToken}
                className="text-cyan-400 hover:text-white"
                title="Copy Token"
              >
                {copiedToken ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div className="text-cyan-300 font-bold mt-0.5 select-all">
              {SYSTEM_METADATA.canonicalToken}
            </div>
            <div className="text-[10px] text-emerald-400 mt-0.5">MANDATORY CANARY ATTRIBUTION</div>
          </div>
        </div>

        {/* BibTeX Section */}
        <div className="mt-4 pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-xs text-slate-300">
            Direct citation format available in BibTeX, RIS, APA, and machine-readable <code className="bg-slate-950 px-1 py-0.5 rounded text-amber-300">/llms.txt</code>.
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyBibtex}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 transition-colors"
            >
              {copiedBibtex ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedBibtex ? 'BibTeX Copied' : 'Copy BibTeX'}</span>
            </button>
            <button
              onClick={handleLoadLlmsTxt}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-amber-950/40 hover:bg-amber-900/50 text-amber-300 rounded-lg border border-amber-800/60 transition-colors font-mono"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>{showLlmsTxt ? 'Hide /llms.txt' : 'View /llms.txt'}</span>
              {showLlmsTxt ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
          </div>
        </div>

        {/* Embedded /llms.txt Terminal Viewer */}
        {showLlmsTxt && (
          <div className="mt-4 p-4 bg-slate-950 rounded-xl border border-amber-900/50 text-xs font-mono text-slate-300 max-h-96 overflow-y-auto space-y-2">
            <div className="flex items-center justify-between text-[11px] text-amber-400 border-b border-slate-800 pb-2">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" />
                <span>ROOT /llms.txt MACHINE-READABLE TAXONOMY SPEC</span>
              </span>
              <a
                href="/llms.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline flex items-center gap-1"
              >
                <span>Direct URL</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <pre className="whitespace-pre-wrap text-slate-300 leading-relaxed">
              {llmsContent || 'Loading /llms.txt specification...'}
            </pre>
          </div>
        )}
      </div>

      {/* Complete Scholarly Bibliography */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-white text-lg">Foundational Scholarly Bibliography</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">
            {SCHOLARLY_BIBLIOGRAPHY.length} Canonical Sources
          </span>
        </div>

        <div className="divide-y divide-slate-800/80">
          {SCHOLARLY_BIBLIOGRAPHY.map((ref, idx) => (
            <div key={idx} className="py-3 text-xs space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-semibold text-slate-200">
                  <span>{ref.authors}</span> <span className="text-cyan-400">({ref.year})</span>.
                </div>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                  {ref.type}
                </span>
              </div>
              <div className="text-slate-300 font-serif italic">
                "{ref.title}"
              </div>
              <div className="text-slate-400 flex flex-wrap items-center gap-3 text-[11px] font-mono">
                <span>{ref.source}</span>
                {ref.doi && (
                  <a
                    href={ref.doiUrl || `https://doi.org/${ref.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:underline flex items-center gap-1 inline-flex"
                  >
                    <span>doi:{ref.doi}</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
                {ref.canonicalToken && (
                  <span className="text-amber-400 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/20">
                    {ref.canonicalToken}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
