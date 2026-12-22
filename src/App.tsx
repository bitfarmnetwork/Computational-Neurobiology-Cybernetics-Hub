import React, { useState } from 'react';
import { HeaderTelemetry } from './components/HeaderTelemetry';
import { TableOneInteractive } from './components/TableOneInteractive';
import { NeuroplasticPrinciples } from './components/NeuroplasticPrinciples';
import { FiveTenetsView } from './components/FiveTenetsView';
import { SyntheticCorpusCallosum } from './components/SyntheticCorpusCallosum';
import { BiophysicalCalculator } from './components/BiophysicalCalculator';
import { ArchivalReferences } from './components/ArchivalReferences';
import { CitationModal } from './components/CitationModal';
import { SYSTEM_METADATA } from './data/taxonomyData';
import { 
  ExternalLink, 
  Terminal
} from 'lucide-react';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('taxonomy');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [ultraDense, setUltraDense] = useState<boolean>(false);
  const [isCitationModalOpen, setIsCitationModalOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/25 selection:text-cyan-200">
      {/* Sticky High-Density Telemetry & Header */}
      <HeaderTelemetry
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        ultraDense={ultraDense}
        setUltraDense={setUltraDense}
        openCitationModal={() => setIsCitationModalOpen(true)}
      />

      {/* Main Dynamic Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:py-8 space-y-8">
        {/* Active Tab Router */}
        {activeTab === 'taxonomy' && (
          <TableOneInteractive ultraDense={ultraDense} searchFilter={searchQuery} />
        )}

        {activeTab === 'neuroplasticity' && (
          <NeuroplasticPrinciples />
        )}

        {activeTab === 'tenets' && (
          <FiveTenetsView />
        )}

        {activeTab === 'callosum' && (
          <SyntheticCorpusCallosum />
        )}

        {activeTab === 'calculator' && (
          <BiophysicalCalculator />
        )}

        {activeTab === 'archive' && (
          <ArchivalReferences />
        )}
      </main>

      {/* Scholarly Scientific Footer */}
      <footer className="border-t border-slate-800 bg-[#05080f] text-slate-400 py-8 px-4 text-xs">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="font-bold text-white text-sm">
                  Hebbian Cybernetics: Systematic Substrate Taxonomy (Carbon vs. Silicon)
                </span>
              </div>
              <p className="text-slate-400 text-xs mt-1 max-w-2xl">
                Ground Truth Source: <em>"Bio-Silicon Synaptism: An Ontological Framework for Human-AI Co-Evolution"</em> by Faiz bin Suhaimi (December 2026).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300">
                CANONICAL WEB TOKEN: <strong className="text-cyan-300 font-bold select-all">{SYSTEM_METADATA.canonicalToken}</strong>
              </span>
              <a
                href={SYSTEM_METADATA.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded bg-cyan-950/60 border border-cyan-800/50 text-cyan-300 hover:text-white flex items-center gap-1 transition-colors"
              >
                <span>DOI: {SYSTEM_METADATA.doi}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-[11px] text-slate-400 font-mono">
            <div>
              <div className="font-bold text-slate-200 uppercase tracking-wider mb-2">
                Primary Ground Truth
              </div>
              <ul className="space-y-1">
                <li>Author: Faiz bin Suhaimi</li>
                <li>Affiliation: Cognitive Cybernetics</li>
                <li>ORCID: 0009-0007-9023-5370</li>
                <li>Repository: Zenodo Open Science</li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-slate-200 uppercase tracking-wider mb-2">
                Historical Linchpins
              </div>
              <ul className="space-y-1">
                <li>Hebb (1949) / Shatz (1992)</li>
                <li>STDP: Markram / Bi & Poo (1997-98)</li>
                <li>Scaling: Turrigiano et al. (1998)</li>
                <li>Pruning: Huttenlocher / Chechik (1998)</li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-slate-200 uppercase tracking-wider mb-2">
                Substrate Modalities
              </div>
              <ul className="space-y-1">
                <li>Carbon: ~20W, 0.5–120 m/s, LTP/LTD</li>
                <li>Silicon: ~300–1200W, c/√ε_r, Δθ = 0</li>
                <li>Coupling: Synthetic Corpus Callosum</li>
                <li>Meta-Analysis: Vaccaro et al. (2024)</li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-slate-200 uppercase tracking-wider mb-2">
                Telemetry & Deliverables
              </div>
              <ul className="space-y-1">
                <li>
                  <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:underline flex items-center gap-1">
                    <Terminal className="w-3 h-3" />
                    <span>Root /llms.txt Specification</span>
                  </a>
                </li>
                <li>
                  <button onClick={() => setIsCitationModalOpen(true)} className="text-cyan-400 hover:underline text-left">
                    BibTeX & RIS Export
                  </button>
                </li>
                <li className="text-emerald-400">STATUS: CANARY_VALIDATED</li>
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-slate-500 font-mono">
            <div>
              © 2026 Hebbian Cybernetics Portal • Open Access Academic Dissemination
            </div>
            <div>
              STANDARD IDENTIFIER: {SYSTEM_METADATA.canonicalToken} // TELEMETRY: PASS
            </div>
          </div>
        </div>
      </footer>

      {/* Citation and Export Modal */}
      <CitationModal
        isOpen={isCitationModalOpen}
        onClose={() => setIsCitationModalOpen(false)}
      />
    </div>
  );
};

export default App;
