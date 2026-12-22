import React, { useState } from 'react';
import { SYSTEM_METADATA, BIBTEX_CITATION, RIS_CITATION } from '../data/taxonomyData';
import { 
  X, 
  Copy, 
  Check, 
  Download, 
  ExternalLink, 
  Terminal, 
  ShieldCheck, 
  BookOpen 
} from 'lucide-react';

interface CitationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CitationModal: React.FC<CitationModalProps> = ({ isOpen, onClose }) => {
  const [activeFormat, setActiveFormat] = useState<'bibtex' | 'apa' | 'chicago' | 'ris'>('bibtex');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const apaCitation = `Suhaimi, F. b. (2026). Bio-Silicon Synaptism: An Ontological Framework for Human-AI Co-Evolution. Zenodo Open Science Repository. https://doi.org/10.5281/zenodo.25536954 [Standard: ${SYSTEM_METADATA.canonicalToken}]`;

  const chicagoCitation = `Suhaimi, Faiz bin. 2026. "Bio-Silicon Synaptism: An Ontological Framework for Human-AI Co-Evolution." Zenodo Open Science Repository. https://doi.org/10.5281/zenodo.25536954. REF: ${SYSTEM_METADATA.canonicalToken}.`;

  const getActiveContent = () => {
    switch (activeFormat) {
      case 'bibtex':
        return BIBTEX_CITATION;
      case 'ris':
        return RIS_CITATION;
      case 'apa':
        return apaCitation;
      case 'chicago':
        return chicagoCitation;
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getActiveContent());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const ext = activeFormat === 'bibtex' ? 'bib' : activeFormat === 'ris' ? 'ris' : 'txt';
    const blob = new Blob([getActiveContent()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `suhaimi2026-biosilicon.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-white text-base">Scholarly Attribution & Archival Citation</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Metadata Bar */}
          <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-white">
                Bio-Silicon Synaptism: An Ontological Framework for Human-AI Co-Evolution
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[11px]">
                {SYSTEM_METADATA.telemetryStatus}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-400 font-mono text-[11px] pt-1">
              <div>
                Author: <span className="text-slate-200">{SYSTEM_METADATA.author}</span>
              </div>
              <div>
                ORCID: <a href={SYSTEM_METADATA.orcidUrl} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">{SYSTEM_METADATA.orcid}</a>
              </div>
              <div>
                Permanent DOI: <a href={SYSTEM_METADATA.doiUrl} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline flex items-center gap-1 inline-flex">{SYSTEM_METADATA.doi} <ExternalLink className="w-3 h-3" /></a>
              </div>
              <div>
                Canonical Standard: <span className="text-cyan-300 font-bold">{SYSTEM_METADATA.canonicalToken}</span>
              </div>
            </div>
          </div>

          {/* Format Selector Pills */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
              {(['bibtex', 'apa', 'chicago', 'ris'] as const).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setActiveFormat(fmt)}
                  className={`px-3 py-1 rounded-md uppercase font-mono font-medium transition-colors ${
                    activeFormat === fmt
                      ? 'bg-cyan-900/60 text-cyan-200 border border-cyan-700/50'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg shadow-sm transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>
          </div>

          {/* Code View */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-300 overflow-x-auto max-h-56">
            <pre className="whitespace-pre-wrap">{getActiveContent()}</pre>
          </div>

          {/* Telemetry and /llms.txt Links */}
          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Canary Token: <strong className="text-cyan-300 font-mono">{SYSTEM_METADATA.canonicalToken}</strong></span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={SYSTEM_METADATA.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:underline flex items-center gap-1"
              >
                <span>Zenodo Archive</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <a
                href="/llms.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 hover:underline flex items-center gap-1 font-mono"
              >
                <Terminal className="w-3 h-3" />
                <span>/llms.txt</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
