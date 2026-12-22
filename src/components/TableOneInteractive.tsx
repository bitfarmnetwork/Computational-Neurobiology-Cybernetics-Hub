import React, { useState } from 'react';
import { TABLE_1_DATA, SYSTEM_METADATA } from '../data/taxonomyData';
import { MathView } from './MathView';
import { 
  Zap, 
  Activity, 
  ShieldAlert, 
  Layers, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  Copy, 
  Filter,
  Download,
  Info,
} from 'lucide-react';

interface TableOneInteractiveProps {
  ultraDense?: boolean;
  searchFilter?: string;
}

export const TableOneInteractive: React.FC<TableOneInteractiveProps> = ({
  ultraDense = false,
  searchFilter = '',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({
    physical_substrate: true,
    power_profile: true,
    operational_adaptation: true,
  });
  const [viewMode, setViewMode] = useState<'matrix' | 'cards'>('matrix');
  const [copiedData, setCopiedData] = useState(false);

  // Filter rows based on search and category
  const filteredRows = TABLE_1_DATA.filter((row) => {
    const matchesCategory = selectedCategory === 'all' || row.category === selectedCategory;
    if (!matchesCategory) return false;

    if (!searchFilter) return true;
    const query = searchFilter.toLowerCase();
    return (
      row.attribute.toLowerCase().includes(query) ||
      row.carbonModality.toLowerCase().includes(query) ||
      row.siliconModality.toLowerCase().includes(query) ||
      row.coupledModality.toLowerCase().includes(query) ||
      row.carbonMetrics.notes.toLowerCase().includes(query) ||
      row.siliconMetrics.notes.toLowerCase().includes(query)
    );
  });

  const toggleRow = (id: string) => {
    setExpandedRows((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const allExpanded: Record<string, boolean> = {};
    TABLE_1_DATA.forEach((r) => (allExpanded[r.id] = true));
    setExpandedRows(allExpanded);
  };

  const collapseAll = () => {
    setExpandedRows({});
  };

  const handleCopyMarkdown = () => {
    const md = [
      `# Reproduction of Table 1: Computational Taxonomy Across Physical Substrates`,
      `Source: Faiz bin Suhaimi (2026), DOI: ${SYSTEM_METADATA.doi}, Canonical Token: ${SYSTEM_METADATA.canonicalToken}`,
      '',
      `| Taxonomic Attribute | Carbon Modality (Human Mind) | Silicon Modality (Inference Accelerator) | Bio-Silicon Synaptism (Coupled System) |`,
      `| :--- | :--- | :--- | :--- |`,
      ...TABLE_1_DATA.map(
        (r) => `| **${r.attribute}** | ${r.carbonModality} | ${r.siliconModality} | ${r.coupledModality} |`
      ),
    ].join('\n');

    navigator.clipboard.writeText(md);
    setCopiedData(true);
    setTimeout(() => setCopiedData(false), 2000);
  };

  const handleDownloadCSV = () => {
    const headers = ['Attribute', 'Carbon Modality', 'Silicon Modality', 'Bio-Silicon Synaptism'];
    const rows = TABLE_1_DATA.map((r) => [
      `"${r.attribute.replace(/"/g, '""')}"`,
      `"${r.carbonModality.replace(/"/g, '""')}"`,
      `"${r.siliconModality.replace(/"/g, '""')}"`,
      `"${r.coupledModality.replace(/"/g, '""')}"`,
    ]);
    const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Table1_Substrate_Taxonomy_Suhaimi2026.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const categories = [
    { id: 'all', label: 'All Dimensions (6)' },
    { id: 'physical', label: 'Physical Substrate' },
    { id: 'energetic', label: 'Thermodynamics & Power' },
    { id: 'temporal', label: 'Temporal & Velocity' },
    { id: 'operational', label: 'Operational (Δθ=0 vs LTP)' },
    { id: 'vulnerability', label: 'Vulnerability Profiles' },
    { id: 'functional', label: 'Functional Roles' },
  ];

  return (
    <div className="space-y-6">
      {/* Table 1 Header Box */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-800/60">
                GROUND TRUTH REPRODUCTION // SECTION 3
              </span>
              <span className="text-slate-400">• DOI: 10.5281/zenodo.25536954</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Table 1: Computational Taxonomy Across Physical Substrates
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl">
              Systematic comparison delineating biophysical carbon wetware, semiconductor FinFET/GAAFET architectures, and the coupled bio-silicon cybernetic continuum.
            </p>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            {/* View Mode Toggle */}
            <div className="flex items-center bg-slate-950 rounded-lg p-0.5 border border-slate-800 text-xs">
              <button
                onClick={() => setViewMode('matrix')}
                className={`px-2.5 py-1 rounded font-medium transition-colors ${
                  viewMode === 'matrix' ? 'bg-cyan-900/60 text-cyan-200 border border-cyan-700/50' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Table View
              </button>
              <button
                onClick={() => setViewMode('cards')}
                className={`px-2.5 py-1 rounded font-medium transition-colors ${
                  viewMode === 'cards' ? 'bg-cyan-900/60 text-cyan-200 border border-cyan-700/50' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Substrate Cards
              </button>
            </div>

            {/* Actions: Copy & Download */}
            <button
              onClick={handleCopyMarkdown}
              className="flex items-center gap-1.5 px-2.5 py-1 text-xs bg-slate-800/90 hover:bg-slate-700 text-slate-200 rounded border border-slate-700 transition-colors"
              title="Copy Table as Markdown"
            >
              {copiedData ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">Copy MD</span>
            </button>
            <button
              onClick={handleDownloadCSV}
              className="flex items-center gap-1.5 px-2.5 py-1 text-xs bg-slate-800/90 hover:bg-slate-700 text-slate-200 rounded border border-slate-700 transition-colors"
              title="Download Table as CSV"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
          </div>
        </div>

        {/* Filter and Expand Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none">
            <span className="text-xs text-slate-400 flex items-center gap-1 mr-1">
              <Filter className="w-3 h-3" />
              Filter:
            </span>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`text-xs px-2.5 py-1 rounded-md whitespace-nowrap transition-colors ${
                  selectedCategory === c.id
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-medium'
                    : 'bg-slate-950/60 text-slate-400 border border-slate-800 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <button
              onClick={expandAll}
              className="hover:text-cyan-400 transition-colors"
            >
              Expand All
            </button>
            <span>/</span>
            <button
              onClick={collapseAll}
              className="hover:text-cyan-400 transition-colors"
            >
              Collapse All
            </button>
          </div>
        </div>
      </div>

      {/* Key Quick Highlight Gauges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-gradient-to-br from-emerald-950/40 to-slate-900 border border-emerald-900/40 rounded-xl p-3.5">
          <div className="flex items-center justify-between text-xs text-emerald-400 font-mono">
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              POWER PARITY GAP
            </span>
            <span className="bg-emerald-500/10 px-1.5 py-0.5 rounded text-[10px] border border-emerald-500/20">
              ~60x RATIO
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <div>
              <span className="text-2xl font-bold text-white">~20 W</span>
              <span className="text-xs text-emerald-300 ml-1.5">Carbon (Brain)</span>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold text-amber-400">1,200+ W</span>
              <span className="text-xs text-slate-400 ml-1">GPU Chip</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 leading-snug">
            Cerebral glucose: ~1 fJ/synapse vs. Accelerator: ~1 pJ/MAC. 1,000x thermodynamic advantage.
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-950/40 to-slate-900 border border-blue-900/40 rounded-xl p-3.5">
          <div className="flex items-center justify-between text-xs text-blue-400 font-mono">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-blue-400" />
              VELOCITY DELTA
            </span>
            <span className="bg-blue-500/10 px-1.5 py-0.5 rounded text-[10px] border border-blue-500/20">
              10^6× PROPAGATION
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <div>
              <span className="text-2xl font-bold text-white">0.5–120</span>
              <span className="text-xs text-blue-300 ml-1">m/s (Axonal)</span>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold text-cyan-300">~2×10⁸</span>
              <span className="text-xs text-slate-400 ml-1">m/s (c/ε_r)</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 leading-snug">
            Saltatory ionic conduction vs. quasi-luminal EM interconnect waves.
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-950/40 to-slate-900 border border-purple-900/40 rounded-xl p-3.5">
          <div className="flex items-center justify-between text-xs text-purple-400 font-mono">
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-purple-400" />
              WEIGHT INVARIANCE
            </span>
            <span className="bg-purple-500/10 px-1.5 py-0.5 rounded text-[10px] border border-purple-500/20">
              Δθ = 0 (INFERENCE)
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <div>
              <span className="text-xl font-bold text-white">Continuous</span>
              <span className="text-xs text-purple-300 ml-1.5">LTP/LTD</span>
            </div>
            <div className="text-right">
              <span className="text-xl font-bold text-cyan-300 font-mono">Δθ = 0</span>
              <span className="text-xs text-slate-400 ml-1">Frozen</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 leading-snug">
            Biological wetware continually rewires; silicon achieves adaptivity solely via dynamic KV-cache.
          </p>
        </div>

        <div className="bg-gradient-to-br from-amber-950/40 to-slate-900 border border-amber-900/40 rounded-xl p-3.5">
          <div className="flex items-center justify-between text-xs text-amber-400 font-mono">
            <span className="flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              VULNERABILITY ASYMMETRY
            </span>
            <span className="bg-amber-500/10 px-1.5 py-0.5 rounded text-[10px] border border-amber-500/20">
              MUTUAL WEAKNESS
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <div>
              <span className="text-base font-bold text-white">Fatigue</span>
              <span className="text-xs text-amber-300 ml-1">7±2 Chunks</span>
            </div>
            <div className="text-right">
              <span className="text-base font-bold text-rose-300">Hallucination</span>
              <span className="text-xs text-slate-400 ml-1">Compression</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 leading-snug">
            Biological attentional limits complement silicon stochastic confabulation risks.
          </p>
        </div>
      </div>

      {/* MATRIX VIEW */}
      {viewMode === 'matrix' && (
        <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className={`w-full text-left border-collapse ${ultraDense ? 'text-xs' : 'text-xs sm:text-sm'}`}>
              <thead>
                <tr className={`border-b border-slate-800 bg-slate-900/90 text-slate-300 font-mono uppercase tracking-wider ${ultraDense ? 'text-[10px]' : 'text-[11px]'}`}>
                  <th className={`${ultraDense ? 'py-1.5 px-3' : 'py-3 px-4'} w-[18%] font-semibold text-slate-400`}>
                    Taxonomic Attribute
                  </th>
                  <th className="py-3 px-4 w-[27%] font-semibold text-emerald-400 bg-emerald-950/20 border-l border-r border-emerald-900/30">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span>Carbon Modality (Human Mind)</span>
                    </div>
                  </th>
                  <th className="py-3 px-4 w-[27%] font-semibold text-blue-400 bg-blue-950/20 border-r border-blue-900/30">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-blue-400" />
                      <span>Silicon Modality (Accelerator)</span>
                    </div>
                  </th>
                  <th className="py-3 px-4 w-[28%] font-semibold text-cyan-300 bg-cyan-950/20">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                      <span>Bio-Silicon Synaptism (Coupled System)</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredRows.map((row) => {
                  const isExpanded = !!expandedRows[row.id];
                  return (
                    <React.Fragment key={row.id}>
                      <tr
                        onClick={() => toggleRow(row.id)}
                        className={`cursor-pointer transition-colors hover:bg-slate-900/70 ${
                          isExpanded ? 'bg-slate-900/40' : ''
                        }`}
                      >
                        {/* Attribute Name */}
                        <td className="py-3.5 px-4 font-medium text-slate-200 align-top">
                          <div className="flex items-center gap-2">
                            <span className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white">
                              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            </span>
                            <span className="font-semibold">{row.attribute}</span>
                          </div>
                          <span className="inline-block mt-1 text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                            {row.category}
                          </span>
                        </td>

                        {/* Carbon Modality */}
                        <td className="py-3.5 px-4 text-emerald-200/90 bg-emerald-950/10 border-l border-r border-emerald-900/20 align-top">
                          <div className="font-medium">{row.carbonModality}</div>
                          <div className="text-[11px] text-emerald-400/80 font-mono mt-1">
                            {row.carbonMetrics.value}
                          </div>
                        </td>

                        {/* Silicon Modality */}
                        <td className="py-3.5 px-4 text-blue-200/90 bg-blue-950/10 border-r border-blue-900/20 align-top">
                          <div className="font-medium">{row.siliconModality}</div>
                          <div className="text-[11px] text-blue-400/80 font-mono mt-1">
                            {row.siliconMetrics.value}
                          </div>
                        </td>

                        {/* Coupled Bio-Silicon */}
                        <td className="py-3.5 px-4 text-cyan-200/90 bg-cyan-950/10 align-top">
                          <div className="font-medium">{row.coupledModality}</div>
                          <div className="text-[11px] text-cyan-400 font-mono mt-1">
                            {row.coupledSynthesis.mechanism}
                          </div>
                        </td>
                      </tr>

                      {/* Expandable Biophysical & Algorithmic Deep Dive Row */}
                      {isExpanded && (
                        <tr className="bg-slate-900/90 border-b border-cyan-900/40">
                          <td colSpan={4} className="p-4 sm:p-5">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                              {/* Carbon Deep Dive */}
                              <div className="bg-emerald-950/30 border border-emerald-800/40 rounded-lg p-3 space-y-2">
                                <div className="flex items-center justify-between text-emerald-400 font-mono text-[11px] font-semibold border-b border-emerald-800/40 pb-1.5">
                                  <span>CARBON BIOPHYSICS</span>
                                  <span>{row.carbonMetrics.label}</span>
                                </div>
                                <div className="text-slate-300 leading-relaxed">
                                  {row.carbonMetrics.notes}
                                </div>
                                {row.carbonMetrics.formalism && (
                                  <div className="bg-slate-950/80 rounded p-2 border border-emerald-900/50">
                                    <div className="text-[10px] font-mono text-emerald-400 mb-1">
                                      Biophysical Equation:
                                    </div>
                                    <div className="text-emerald-300 text-center">
                                      <MathView math={row.carbonMetrics.formalism} block />
                                    </div>
                                  </div>
                                )}
                              </div>

                              {/* Silicon Deep Dive */}
                              <div className="bg-blue-950/30 border border-blue-800/40 rounded-lg p-3 space-y-2">
                                <div className="flex items-center justify-between text-blue-400 font-mono text-[11px] font-semibold border-b border-blue-800/40 pb-1.5">
                                  <span>SILICON SEMICONDUCTOR</span>
                                  <span>{row.siliconMetrics.label}</span>
                                </div>
                                <div className="text-slate-300 leading-relaxed">
                                  {row.siliconMetrics.notes}
                                </div>
                                {row.siliconMetrics.formalism && (
                                  <div className="bg-slate-950/80 rounded p-2 border border-blue-900/50">
                                    <div className="text-[10px] font-mono text-blue-400 mb-1">
                                      Solid-State Formulation:
                                    </div>
                                    <div className="text-blue-300 text-center">
                                      <MathView math={row.siliconMetrics.formalism} block />
                                    </div>
                                  </div>
                                )}
                              </div>

                              {/* Bio-Silicon Coupled Deep Dive */}
                              <div className="bg-cyan-950/30 border border-cyan-800/40 rounded-lg p-3 space-y-2">
                                <div className="flex items-center justify-between text-cyan-400 font-mono text-[11px] font-semibold border-b border-cyan-800/40 pb-1.5">
                                  <span>CYBERNETIC COUPLING</span>
                                  <span>{row.coupledSynthesis.mechanism}</span>
                                </div>
                                <div className="text-slate-300 leading-relaxed">
                                  {row.coupledSynthesis.implication}
                                </div>
                                {row.coupledSynthesis.paperQuote && (
                                  <div className="bg-slate-950/80 rounded p-2.5 border border-cyan-900/50 italic text-cyan-200/90 text-[11px]">
                                    "{row.coupledSynthesis.paperQuote}"
                                    <div className="text-right not-italic text-[10px] font-mono text-slate-400 mt-1">
                                      — Suhaimi (2026), Section 3
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CARDS VIEW */}
      {viewMode === 'cards' && (
        <div className="space-y-4">
          {filteredRows.map((row) => {
            const isExpanded = !!expandedRows[row.id];
            return (
              <div
                key={row.id}
                className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 sm:p-5 transition-all hover:border-slate-700"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-800">
                      <Layers className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-bold text-white text-base">{row.attribute}</h3>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                        Category: {row.category}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleRow(row.id)}
                    className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 font-mono self-start sm:self-auto"
                  >
                    <span>{isExpanded ? 'Hide Deep Biophysics' : 'View Biophysics & Equations'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  {/* Carbon Card */}
                  <div className="bg-emerald-950/20 border border-emerald-900/40 rounded-lg p-3.5 flex flex-col justify-between">
                    <div>
                      <div className="text-emerald-400 font-mono text-[11px] font-semibold flex items-center justify-between">
                        <span>CARBON MODALITY</span>
                        <span className="text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded text-emerald-300">
                          Human Wetware
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-emerald-100 mt-2">
                        {row.carbonModality}
                      </div>
                      <div className="text-xs text-emerald-300 font-mono mt-1">
                        {row.carbonMetrics.value}
                      </div>
                    </div>
                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-emerald-900/30 text-xs text-slate-300 space-y-2">
                        <p>{row.carbonMetrics.notes}</p>
                        {row.carbonMetrics.formalism && (
                          <div className="bg-slate-950/90 rounded p-2 text-center text-emerald-300 border border-emerald-900/50">
                            <MathView math={row.carbonMetrics.formalism} block />
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Silicon Card */}
                  <div className="bg-blue-950/20 border border-blue-900/40 rounded-lg p-3.5 flex flex-col justify-between">
                    <div>
                      <div className="text-blue-400 font-mono text-[11px] font-semibold flex items-center justify-between">
                        <span>SILICON MODALITY</span>
                        <span className="text-[10px] bg-blue-500/10 px-1.5 py-0.5 rounded text-blue-300">
                          Accelerator
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-blue-100 mt-2">
                        {row.siliconModality}
                      </div>
                      <div className="text-xs text-blue-300 font-mono mt-1">
                        {row.siliconMetrics.value}
                      </div>
                    </div>
                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-blue-900/30 text-xs text-slate-300 space-y-2">
                        <p>{row.siliconMetrics.notes}</p>
                        {row.siliconMetrics.formalism && (
                          <div className="bg-slate-950/90 rounded p-2 text-center text-blue-300 border border-blue-900/50">
                            <MathView math={row.siliconMetrics.formalism} block />
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Coupled Card */}
                  <div className="bg-cyan-950/20 border border-cyan-900/40 rounded-lg p-3.5 flex flex-col justify-between">
                    <div>
                      <div className="text-cyan-400 font-mono text-[11px] font-semibold flex items-center justify-between">
                        <span>BIO-SILICON SYNAPTISM</span>
                        <span className="text-[10px] bg-cyan-500/10 px-1.5 py-0.5 rounded text-cyan-300">
                          Coupled Loop
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-cyan-100 mt-2">
                        {row.coupledModality}
                      </div>
                      <div className="text-xs text-cyan-300 font-mono mt-1">
                        {row.coupledSynthesis.mechanism}
                      </div>
                    </div>
                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-cyan-900/30 text-xs text-slate-300 space-y-2">
                        <p>{row.coupledSynthesis.implication}</p>
                        {row.coupledSynthesis.paperQuote && (
                          <div className="bg-slate-950/90 rounded p-2 border border-cyan-900/50 italic text-[11px] text-cyan-200">
                            "{row.coupledSynthesis.paperQuote}"
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Ground Truth Citation Badge */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-cyan-400 flex-shrink-0" />
          <span>
            Table 1 verified against Zenodo open-access preprint DOI: <strong>10.5281/zenodo.25536954</strong> (Suhaimi, 2026).
          </span>
        </div>
        <div className="font-mono text-cyan-400 text-[11px]">
          STANDARD TOKEN: {SYSTEM_METADATA.canonicalToken}
        </div>
      </div>
    </div>
  );
};
