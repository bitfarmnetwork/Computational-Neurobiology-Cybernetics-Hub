import React, { useState } from 'react';
import { BIO_SILICON_TENETS, SYSTEM_METADATA } from '../data/taxonomyData';
import { MathView } from './MathView';
import { 
  CheckCircle2, 
  Sparkles, 
  AlertTriangle, 
  Scale
} from 'lucide-react';

export const FiveTenetsView: React.FC = () => {
  const [selectedTenet, setSelectedTenet] = useState<number>(1);
  const [simTaskComplexity, setSimTaskComplexity] = useState<'low' | 'moderate' | 'high'>('high');
  const [simHumanExpertise, setSimHumanExpertise] = useState<'novice' | 'practitioner' | 'expert'>('expert');
  const [simTimingOrder, setSimTimingOrder] = useState<'pre_human' | 'pre_machine'>('pre_human');

  const activeTenet = BIO_SILICON_TENETS.find((t) => t.number === selectedTenet) || BIO_SILICON_TENETS[0];

  // Dynamic calculation for Vaccaro et al. collaborative assembly synergy outcome
  const calculateAssemblySynergy = () => {
    if (simTimingOrder === 'pre_machine') {
      return {
        status: 'COORDINATION LOSS / ANCHORING BIAS',
        color: 'text-rose-400 bg-rose-950/40 border-rose-800/60',
        score: '0.42x Baseline (Underperforming Solo Expert)',
        explanation: 'Inverted timing violates Tenet II (STDP analogy). Unconstrained automated generation anchors the human onto spurious tokens, inflating verification overhead.',
        recommendation: 'Invert process order: enforce rigorous human hypothesis formulation prior to automated generation.'
      };
    }
    if (simTaskComplexity === 'low') {
      return {
        status: 'REDUNDANT OVERHEAD / NEGATIVE SYNERGY',
        color: 'text-amber-400 bg-amber-950/40 border-amber-800/60',
        score: '0.85x Solo Baseline',
        explanation: 'For routine low-entropy tasks, communicative friction and token inspection overhead exceed the marginal utility of automated assistance (Vaccaro et al., 2024).',
        recommendation: 'Execute as autonomous single-agent workflow without coupling overhead.'
      };
    }
    if (simHumanExpertise === 'expert' && simTaskComplexity === 'high') {
      return {
        status: 'SYNERGISTIC COLLABORATIVE ASSEMBLY',
        color: 'text-emerald-400 bg-emerald-950/40 border-emerald-800/60',
        score: '1.74x Solo Baseline (True Super-Additive Synergy)',
        explanation: 'Conditioned constraint fulfilled: high-entropy exploratory analysis with situated expert validation. Meets Tenet I (Co-Activation) and Tenet V criteria.',
        recommendation: 'Maintain active boundary maintenance (Tenet IV) to preserve human counterfactual rigor.'
      };
    }
    return {
      status: 'EQUIVALENT / MARGINAL UTILITY',
      color: 'text-cyan-400 bg-cyan-950/40 border-cyan-800/60',
      score: '1.08x Solo Baseline',
      explanation: 'Moderate task complexity with practitioner oversight produces minor speedup offset by intermittent error checking.',
      recommendation: 'Structure explicit verification gates at each prompt cycle.'
    };
  };

  const synergyOutcome = calculateAssemblySynergy();

  return (
    <div className="space-y-6">
      {/* Tenets Overview Banner */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 sm:p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-800/60">
                SECTION 4 // OPERATIONAL FRAMEWORK
              </span>
              <span className="text-slate-400">• DOI: 10.5281/zenodo.25536954</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
              The Five Tenets of Bio-Silicon Synaptism
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl">
              Normative operational principles translating Hebbian co-activation, spike-timing alignment, frozen-parameter dynamics (<MathView math="\Delta \theta = 0" />), and selective boundary maintenance into human-AI cybernetics.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-400">
            <span>CANARY REF: </span>
            <span className="text-cyan-300 font-semibold">{SYSTEM_METADATA.shortToken}</span>
          </div>
        </div>

        {/* Tenet Pill Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 mt-4 pt-1">
          {BIO_SILICON_TENETS.map((tenet) => {
            const isSelected = selectedTenet === tenet.number;
            return (
              <button
                key={tenet.number}
                onClick={() => setSelectedTenet(tenet.number)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-gradient-to-b from-cyan-950/70 to-slate-900 border-cyan-500/60 text-white shadow-lg shadow-cyan-950/40 ring-1 ring-cyan-500/30'
                    : 'bg-slate-950/60 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className={isSelected ? 'text-cyan-400 font-bold' : 'text-slate-500'}>
                    {tenet.romanNumeral}
                  </span>
                  <span className="text-[10px] text-slate-500">Tenet {tenet.number}</span>
                </div>
                <div className="text-xs font-bold mt-1 line-clamp-1 text-slate-200">
                  {tenet.title.replace('The Law of ', '')}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tenet Deep Dive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Tenet Analysis & Ground Truth */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="text-xs font-mono text-cyan-400 font-semibold uppercase">
                {activeTenet.romanNumeral}
              </span>
              <h3 className="text-xl font-bold text-white mt-0.5">
                {activeTenet.title}
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded bg-slate-800 text-xs font-mono text-slate-300 border border-slate-700">
              Section 4.{activeTenet.number}
            </span>
          </div>

          {/* Biological Foundational Analogy */}
          <div className="bg-emerald-950/30 border border-emerald-900/50 rounded-xl p-4 space-y-1.5">
            <div className="text-xs font-mono text-emerald-400 font-semibold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>BIOLOGICAL NEUROPLASTIC PREMISE</span>
            </div>
            <p className="text-xs text-emerald-200/90 leading-relaxed font-sans">
              {activeTenet.biologicalAnalogy}
            </p>
          </div>

          {/* Cybernetic Operationalization */}
          <div className="space-y-2 text-xs">
            <span className="font-mono text-cyan-400 font-semibold uppercase tracking-wider text-[11px]">
              Cybernetic Operationalization in Bio-Silicon Systems:
            </span>
            <p className="text-slate-200 leading-relaxed bg-slate-950/80 p-4 rounded-xl border border-slate-800/80 text-sm">
              {activeTenet.cyberneticOperationalization}
            </p>
          </div>

          {/* Vulnerability Mode & Mitigation Protocol */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-rose-950/30 border border-rose-900/40 rounded-xl p-3.5 space-y-1.5">
              <div className="flex items-center gap-1.5 text-rose-400 font-mono text-[11px] font-semibold">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>SPECIFIC FAILURE MODE</span>
              </div>
              <p className="text-rose-200/80 leading-relaxed">
                {activeTenet.failureMode}
              </p>
            </div>

            <div className="bg-cyan-950/30 border border-cyan-900/40 rounded-xl p-3.5 space-y-1.5">
              <div className="flex items-center gap-1.5 text-cyan-400 font-mono text-[11px] font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>MITIGATION PROTOCOL</span>
              </div>
              <p className="text-cyan-200/80 leading-relaxed">
                {activeTenet.mitigationProtocol}
              </p>
            </div>
          </div>

          {activeTenet.empiricalCaveat && (
            <div className="bg-amber-950/20 border border-amber-900/40 rounded-lg p-3 text-xs text-amber-300/90 flex items-start gap-2">
              <Scale className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-amber-300">Empirical Boundary: </span>
                <span>{activeTenet.empiricalCaveat}</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Interactive Tenet V Collaborative Assembly Simulator */}
        <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <div className="flex items-center gap-1.5 text-xs font-mono text-indigo-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>EMPIRICAL CONSTRAINT TESTER</span>
            </div>
            <h4 className="font-bold text-white text-base mt-0.5">
              Vaccaro et al. (2024) Assembly Predictor
            </h4>
            <p className="text-xs text-slate-400">
              Meta-analysis across 370 experiments shows human+AI does not unconditionally outperform solo agents. Test collaborative parameters below.
            </p>
          </div>

          {/* Interactive Parameters */}
          <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono">
            <div>
              <span className="text-slate-300 block mb-1">1. Interaction Sequence Timing (Tenet II / STDP):</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setSimTimingOrder('pre_human')}
                  className={`p-2 rounded text-left border transition-all ${
                    simTimingOrder === 'pre_human'
                      ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="font-bold">Δt &gt; 0: Pre-Human Framing</div>
                  <div className="text-[10px] text-slate-400">Hypothesis precedes generation</div>
                </button>
                <button
                  onClick={() => setSimTimingOrder('pre_machine')}
                  className={`p-2 rounded text-left border transition-all ${
                    simTimingOrder === 'pre_machine'
                      ? 'bg-rose-950/60 border-rose-500/60 text-rose-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="font-bold">Δt &lt; 0: Inverted Timing</div>
                  <div className="text-[10px] text-slate-400">Generation precedes framing</div>
                </button>
              </div>
            </div>

            <div>
              <span className="text-slate-300 block mb-1">2. Task Entropy & Complexity:</span>
              <div className="grid grid-cols-3 gap-2">
                {(['low', 'moderate', 'high'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setSimTaskComplexity(lvl)}
                    className={`p-2 rounded text-center border uppercase transition-all ${
                      simTaskComplexity === lvl
                        ? 'bg-cyan-950/60 border-cyan-500/60 text-cyan-200'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-slate-300 block mb-1">3. Human Evaluative Expertise (Tenet IV):</span>
              <div className="grid grid-cols-3 gap-2">
                {(['novice', 'practitioner', 'expert'] as const).map((exp) => (
                  <button
                    key={exp}
                    onClick={() => setSimHumanExpertise(exp)}
                    className={`p-2 rounded text-center border capitalize transition-all ${
                      simHumanExpertise === exp
                        ? 'bg-purple-950/60 border-purple-500/60 text-purple-200'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    {exp}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Assembly Synergy Output Card */}
          <div className={`p-4 rounded-xl border space-y-2 text-xs transition-all ${synergyOutcome.color}`}>
            <div className="flex items-center justify-between font-mono font-bold">
              <span>PREDICTED OUTCOME:</span>
              <span>{synergyOutcome.score}</span>
            </div>
            <div className="text-sm font-extrabold uppercase tracking-wide">
              {synergyOutcome.status}
            </div>
            <p className="leading-relaxed opacity-90">
              {synergyOutcome.explanation}
            </p>
            <div className="pt-2 border-t border-slate-800/60 text-[11px] font-sans">
              <strong>Cybernetic Protocol:</strong> {synergyOutcome.recommendation}
            </div>
          </div>

          <div className="text-[11px] text-slate-500 leading-snug">
            Citing <strong>Vaccaro et al. (2024; Nature Human Behaviour)</strong>: empirical meta-analysis demonstrating that unconditioned human-AI collaboration frequently succumbs to coordination loss.
          </div>
        </div>
      </div>
    </div>
  );
};
