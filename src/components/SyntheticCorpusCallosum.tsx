import React, { useState } from 'react';
import { CORPUS_CALLOSUM_NODES, SYSTEM_METADATA } from '../data/taxonomyData';
import { 
  Cpu, 
  Brain, 
  AlertCircle, 
  ArrowLeftRight, 
  Zap, 
  Radio, 
  Activity, 
  Info,
  CheckCircle2,
  XCircle
} from 'lucide-react';

export const SyntheticCorpusCallosum: React.FC = () => {
  const [conduitState, setConduitState] = useState<'nominal' | 'degraded' | 'severed'>('nominal');
  const [activeMessage, setActiveMessage] = useState<string | null>(null);
  const [isTransmitting, setIsTransmitting] = useState<boolean>(false);

  const triggerCallosalPulse = () => {
    setIsTransmitting(true);
    if (conduitState === 'nominal') {
      setActiveMessage('Prompt Intent ➔ Evaluative Scoping ➔ High-Dim Vector Search ➔ Structured Detokenization ➔ Human Verification [Round-trip ~350 ms]');
    } else if (conduitState === 'degraded') {
      setActiveMessage('High Latency / Context Compression Drop: Packet latency > 2500 ms. Prompt drift detected.');
    } else {
      setActiveMessage('COMMUNICATION SEVERED: Sperry (1968) Split-Brain Condition. Evaluative and Generative modules isolated.');
    }
    setTimeout(() => setIsTransmitting(false), 1200);
  };

  const humanNode = CORPUS_CALLOSUM_NODES.find((n) => n.id === 'evaluative')!;
  const conduitNode = CORPUS_CALLOSUM_NODES.find((n) => n.id === 'conduit')!;
  const siliconNode = CORPUS_CALLOSUM_NODES.find((n) => n.id === 'generative')!;

  return (
    <div className="space-y-6">
      {/* Header Box */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 sm:p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-800/60">
                SECTION 5 // FUNCTIONAL SCHEMATIC
              </span>
              <span className="text-slate-400">• Sperry (1968) & Gazzaniga (2000) Grounding</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
              The Synthetic Corpus Callosum Metaphor
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl">
              Engineering metaphor modeling the communicative feedback tract linking human situated evaluative agency with solid-state silicon vector compute modules.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={triggerCallosalPulse}
              disabled={isTransmitting}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                isTransmitting
                  ? 'bg-cyan-500 text-slate-950'
                  : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-md shadow-cyan-950'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{isTransmitting ? 'Transmitting...' : 'Send Cybernetic Pulse'}</span>
            </button>
          </div>
        </div>

        {/* Conduit State Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-1">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-slate-400">CONDUIT INTEGRITY MODE:</span>
            <div className="flex items-center bg-slate-950 rounded-lg p-0.5 border border-slate-800">
              <button
                onClick={() => setConduitState('nominal')}
                className={`px-3 py-1 rounded-md transition-all ${
                  conduitState === 'nominal'
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-700/60 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Nominal (Coupled)
              </button>
              <button
                onClick={() => setConduitState('degraded')}
                className={`px-3 py-1 rounded-md transition-all ${
                  conduitState === 'degraded'
                    ? 'bg-amber-950 text-amber-300 border border-amber-700/60 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Degraded (Friction)
              </button>
              <button
                onClick={() => setConduitState('severed')}
                className={`px-3 py-1 rounded-md transition-all ${
                  conduitState === 'severed'
                    ? 'bg-rose-950 text-rose-300 border border-rose-700/60 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Severed (Split-Brain)
              </button>
            </div>
          </div>

          <div className="text-xs font-mono text-slate-400">
            <span>CANARY REF: </span>
            <span className="text-cyan-300 font-semibold">{SYSTEM_METADATA.shortToken}</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Callosum Schematic (Figure 2 Reproduction) */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 sm:p-6 shadow-2xl relative overflow-hidden">
        {/* Animated conduit pulse background line */}
        <div className="hidden lg:block absolute left-1/4 right-1/4 top-1/2 -translate-y-1/2 h-0.5 bg-slate-800 z-0">
          <div
            className={`h-full transition-all duration-700 ${
              conduitState === 'nominal'
                ? 'bg-gradient-to-r from-emerald-500 via-cyan-400 to-blue-500'
                : conduitState === 'degraded'
                ? 'bg-amber-500 stroke-dasharray'
                : 'bg-transparent'
            } ${isTransmitting ? 'opacity-100 scale-y-150' : 'opacity-40'}`}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 items-stretch">
          {/* Node 1: Evaluative Module (Human) */}
          <div className="lg:col-span-4 bg-emerald-950/20 border border-emerald-800/40 rounded-xl p-4 sm:p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-emerald-400 border-b border-emerald-800/30 pb-2">
                <span className="flex items-center gap-1.5 font-bold">
                  <Brain className="w-4 h-4 text-emerald-400" />
                  EVALUATIVE MODULE
                </span>
                <span className="bg-emerald-500/10 px-2 py-0.5 rounded text-[10px] text-emerald-300 border border-emerald-500/20">
                  Carbon Wetware
                </span>
              </div>
              <h3 className="text-base font-bold text-white mt-2">Situated Human Operator</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Res Cogitans / Grounded Teleological Node
              </p>

              <div className="space-y-2 mt-4 text-xs">
                <span className="text-[11px] font-mono text-emerald-400 font-semibold uppercase">
                  Primary Functional Mandates:
                </span>
                <ul className="space-y-1.5 text-slate-200">
                  {humanNode.roles.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5">•</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-emerald-900/30 space-y-1.5 text-[11px] font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Power Budget:</span>
                <span className="text-emerald-300 font-bold">~20 W (Glucose)</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Deliberative Pacing:</span>
                <span className="text-emerald-300">0.2 to 10 s cycles</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Bottleneck:</span>
                <span className="text-amber-400">Miller 7±2 chunks</span>
              </div>
            </div>
          </div>

          {/* Center: Communicative Conduit (Synthetic Corpus Callosum) */}
          <div className={`lg:col-span-4 rounded-xl p-4 sm:p-5 flex flex-col justify-between space-y-4 border transition-all ${
            conduitState === 'nominal'
              ? 'bg-slate-900/90 border-cyan-700/50 shadow-lg shadow-cyan-950/30'
              : conduitState === 'degraded'
              ? 'bg-amber-950/30 border-amber-700/60'
              : 'bg-rose-950/30 border-rose-700/60'
          }`}>
            <div>
              <div className="flex items-center justify-between text-xs font-mono border-b border-slate-800 pb-2">
                <span className="flex items-center gap-1.5 font-bold text-cyan-400">
                  <ArrowLeftRight className="w-4 h-4 text-cyan-400" />
                  COMMUNICATIVE CONDUIT
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  conduitState === 'nominal'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : conduitState === 'degraded'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                }`}>
                  {conduitState}
                </span>
              </div>

              <h3 className="text-base font-bold text-white mt-2 text-center">
                Synthetic Corpus Callosum
              </h3>
              <p className="text-xs text-slate-400 text-center">
                Prompt / Response Low-Latency Feedback Loop
              </p>

              {/* Status Graphic */}
              <div className="my-4 p-3 rounded-lg bg-slate-950 border border-slate-800 text-center">
                {conduitState === 'nominal' ? (
                  <div className="text-xs text-cyan-300 space-y-1">
                    <div className="flex items-center justify-center gap-1.5 font-mono text-emerald-400 font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>COHERENT INTER-HEMISPHERIC SIGNALING</span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Synchronized bidirectional feedback: low-entropy framing ➔ fast vector retrieval ➔ qualitative appraisal.
                    </p>
                  </div>
                ) : conduitState === 'degraded' ? (
                  <div className="text-xs text-amber-300 space-y-1">
                    <div className="flex items-center justify-center gap-1.5 font-mono font-bold text-amber-400">
                      <AlertCircle className="w-4 h-4" />
                      <span>IMPEDANCE MISMATCH / FRICTION</span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Prompt ambiguity or context compression drop introduces error compounding and high verification burden.
                    </p>
                  </div>
                ) : (
                  <div className="text-xs text-rose-300 space-y-1">
                    <div className="flex items-center justify-center gap-1.5 font-mono font-bold text-rose-400">
                      <XCircle className="w-4 h-4" />
                      <span>COMMUNICATION SEVERED (SPERRY 1968)</span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Isolated operation: Human encounters working-memory paralysis; silicon model confabulates ungrounded tokens.
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-1.5 text-xs text-slate-300">
                <span className="text-[11px] font-mono text-cyan-400 font-semibold uppercase">
                  Conduit Architecture:
                </span>
                <ul className="space-y-1 text-slate-300 text-xs">
                  {conduitNode.roles.slice(0, 3).map((r, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-cyan-400">▸</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 text-[11px] font-mono space-y-1">
              <div className="flex justify-between text-slate-400">
                <span>Latency Envelope:</span>
                <span className="text-cyan-300">50 ms to 2 s</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Throughput:</span>
                <span className="text-cyan-300">30–200 tokens/s</span>
              </div>
            </div>
          </div>

          {/* Node 3: Generative Module (Silicon Accelerator) */}
          <div className="lg:col-span-4 bg-blue-950/20 border border-blue-800/40 rounded-xl p-4 sm:p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-blue-400 border-b border-blue-800/30 pb-2">
                <span className="flex items-center gap-1.5 font-bold">
                  <Cpu className="w-4 h-4 text-blue-400" />
                  GENERATIVE MODULE
                </span>
                <span className="bg-blue-500/10 px-2 py-0.5 rounded text-[10px] text-blue-300 border border-blue-500/20">
                  Silicon Matrix
                </span>
              </div>
              <h3 className="text-base font-bold text-white mt-2">Inference Accelerator Model</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Res Extensa / High-Dimensional Search Engine
              </p>

              <div className="space-y-2 mt-4 text-xs">
                <span className="text-[11px] font-mono text-blue-400 font-semibold uppercase">
                  Primary Functional Mandates:
                </span>
                <ul className="space-y-1.5 text-slate-200">
                  {siliconNode.roles.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-blue-400 mt-0.5">•</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-blue-900/30 space-y-1.5 text-[11px] font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Power Budget:</span>
                <span className="text-blue-300 font-bold">300 to 1,200+ W</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Weights Adaptation:</span>
                <span className="text-cyan-300 font-bold">Δθ = 0 (Frozen)</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Vulnerability:</span>
                <span className="text-rose-400">Stochastic Hallucination</span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Telemetry Message Strip */}
        {activeMessage && (
          <div className="mt-4 p-3 bg-slate-900/95 border border-cyan-500/40 rounded-lg text-xs font-mono text-cyan-200 animate-fadeIn flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>{activeMessage}</span>
            </div>
            <span className="text-[10px] text-slate-400">REF: 26270x2048rsa1988-H</span>
          </div>
        )}
      </div>

      {/* Historical Neurobiology Grounding (Sperry 1968 & Gazzaniga 2000) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2">
          <div className="font-bold text-white flex items-center gap-1.5">
            <Info className="w-4 h-4 text-cyan-400" />
            <span>Sperry (1968) & Gazzaniga (2000) Split-Brain Studies</span>
          </div>
          <p className="leading-relaxed text-slate-300">
            In mammalian neuroanatomy, the corpus callosum contains ~200 million axonal fibers interconnecting the cerebral hemispheres. When severed surgically (callosotomy), each hemisphere processes visual and motor inputs independently without unified awareness, proving that sophisticated cognition is inherently distributed across communicative conduits.
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2">
          <div className="font-bold text-white flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>Cybernetic Synthesis (Suhaimi, 2026)</span>
          </div>
          <p className="leading-relaxed text-slate-300">
            The Synthetic Corpus Callosum serves as the operational bridge between living human intentionality and frozen-weight silicon matrix multiplication. When communicative latency and semantic fidelity are maintained, the coupled assembly functions as a single unified epistemic engine.
          </p>
        </div>
      </div>
    </div>
  );
};
