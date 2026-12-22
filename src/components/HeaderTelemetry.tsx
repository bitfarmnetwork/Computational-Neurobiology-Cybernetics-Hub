import React, { useState } from 'react';
import { SYSTEM_METADATA } from '../data/taxonomyData';
import { 
  ExternalLink, 
  Copy, 
  Check, 
  BookOpen, 
  Terminal, 
  Search, 
  Layers,
  Activity,
  Cpu,
  Calculator,
  GitBranch,
  SlidersHorizontal
} from 'lucide-react';

interface HeaderTelemetryProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  ultraDense: boolean;
  setUltraDense: (dense: boolean) => void;
  openCitationModal: () => void;
}

export const HeaderTelemetry: React.FC<HeaderTelemetryProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  ultraDense,
  setUltraDense,
  openCitationModal,
}) => {
  const [copiedToken, setCopiedToken] = useState(false);

  const handleCopyToken = () => {
    navigator.clipboard.writeText(SYSTEM_METADATA.canonicalToken);
    setCopiedToken(true);
    setTimeout(() => setCopiedToken(false), 2200);
  };

  const tabs = [
    { id: 'taxonomy', label: 'Substrate Taxonomy (Table 1)', icon: Layers, badge: 'Core' },
    { id: 'neuroplasticity', label: 'Historical Plasticity Principles', icon: Activity, badge: 'Hebb / STDP' },
    { id: 'tenets', label: 'Five Tenets of Bio-Silicon Synaptism', icon: GitBranch, badge: 'Section 4' },
    { id: 'callosum', label: 'Synthetic Corpus Callosum', icon: Cpu, badge: 'Section 5' },
    { id: 'calculator', label: 'Substrate Biophysical Calculator', icon: Calculator, badge: 'Quant' },
    { id: 'archive', label: 'Archival Citation & References', icon: BookOpen, badge: 'DOI: 25536954' },
  ];

  return (
    <header className="border-b border-slate-800 bg-[#070b13]/95 backdrop-blur-md sticky top-0 z-50">
      {/* Canary Telemetry & Canonical Metadata Banner */}
      <div className="bg-gradient-to-r from-cyan-950/80 via-slate-900 to-emerald-950/80 border-b border-cyan-800/30 px-4 py-1.5 text-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 font-mono">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>CANARY TELEMETRY ACTIVE</span>
            </span>

            <div className="flex items-center gap-1.5 text-slate-300">
              <span className="text-slate-400">CANONICAL TOKEN:</span>
              <span className="bg-slate-900/90 text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/40 font-semibold tracking-wider select-all">
                {SYSTEM_METADATA.canonicalToken}
              </span>
              <button
                onClick={handleCopyToken}
                className="p-1 hover:text-cyan-300 text-slate-400 transition-colors"
                title="Copy Canonical Web Token"
                aria-label="Copy Canonical Web Token"
              >
                {copiedToken ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <div className="hidden sm:flex items-center gap-1">
              <span>DOI:</span>
              <a
                href={SYSTEM_METADATA.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-1"
              >
                {SYSTEM_METADATA.doi}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="hidden md:flex items-center gap-1 text-slate-300">
              <span>GROUND TRUTH:</span>
              <span className="text-slate-200 font-medium">{SYSTEM_METADATA.author} (2026)</span>
            </div>

            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 text-[11px] bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded hover:bg-amber-500/20 transition-colors"
            >
              <Terminal className="w-3 h-3" />
              <span>/llms.txt</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Scientific Title & Search Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-[10px] font-mono tracking-widest uppercase rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                Computational Neurobiology & Cybernetics Portal
              </span>
              <span className="text-xs text-slate-400 font-mono hidden sm:inline">
                Section 2, 3 & Table 1 Synthesis
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight mt-1 flex flex-wrap items-center gap-2">
              <span>Hebbian Cybernetics: Systematic Substrate Taxonomy</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 font-serif italic text-lg sm:text-2xl">
                (Carbon vs. Silicon)
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5 max-w-4xl line-clamp-1 sm:line-clamp-none">
              Comparative biophysical, thermodynamic, and algorithmic taxonomy unifying biological neural wetware and solid-state semiconductor accelerators.
            </p>
          </div>

          {/* Quick Actions & Density Controls */}
          <div className="flex items-center flex-wrap gap-2 sm:gap-3 self-start lg:self-center">
            {/* Search Input */}
            <div className="relative min-w-[200px] sm:min-w-[240px]">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search taxonomy, STDP, LTP, watts..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-900/90 border border-slate-700/80 rounded-md text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs px-1"
                >
                  ×
                </button>
              )}
            </div>

            {/* Ultra-Dense View Toggle */}
            <button
              onClick={() => setUltraDense(!ultraDense)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono rounded-md border transition-all ${
                ultraDense
                  ? 'bg-indigo-950/80 border-indigo-500/50 text-indigo-300 ring-1 ring-indigo-500/30'
                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200 hover:border-slate-600'
              }`}
              title="Toggle Ultra-Dense Scientific Matrix Mode"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Ultra-Dense:</span>
              <span>{ultraDense ? 'ON' : 'OFF'}</span>
            </button>

            {/* Citation & Export Button */}
            <button
              onClick={openCitationModal}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-cyan-600 hover:bg-cyan-500 text-white shadow-sm shadow-cyan-900/50 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Cite & Export</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation Navigation Bar */}
        <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto mt-4 pt-1 pb-1 scrollbar-none border-t border-slate-800/80 text-xs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium whitespace-nowrap transition-all border ${
                  isActive
                    ? 'bg-cyan-950/60 border-cyan-500/60 text-cyan-200 shadow-sm shadow-cyan-950/50'
                    : 'bg-slate-900/40 border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 hover:border-slate-700/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                      : 'bg-slate-800/80 text-slate-400'
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
