import React, { useState, useId } from 'react';
import { NEUROPLASTIC_PRINCIPLES } from '../data/taxonomyData';
import { MathView } from './MathView';
import { 
  Zap, 
  Play, 
  RotateCcw, 
  TrendingUp, 
  Scissors, 
  Scale
} from 'lucide-react';

export const NeuroplasticPrinciples: React.FC = () => {
  const [activePrinciple, setActivePrinciple] = useState<'hebbian' | 'stdp' | 'homeostasis_pruning'>('hebbian');
  const uniqueId = useId();

  // --- STATE FOR HEBBIAN SIMULATOR ---
  const [hebbXi, setHebbXi] = useState<number>(0.85); // Pre-synaptic activation
  const [hebbXj, setHebbXj] = useState<number>(0.75); // Post-synaptic activation
  const [hebbEta, setHebbEta] = useState<number>(0.15); // Learning rate
  const [hebbUseOja, setHebbUseOja] = useState<boolean>(true); // Oja's rule normalization
  const [hebbHistory, setHebbHistory] = useState<number[]>([0.2, 0.32, 0.45, 0.58, 0.71, 0.82, 0.89]);

  const calculateHebbDelta = () => {
    const rawDelta = hebbEta * hebbXi * hebbXj;
    const currentW = hebbHistory[hebbHistory.length - 1] || 0.5;
    if (hebbUseOja) {
      // Oja's rule: delta_w = eta * (x_i * x_j - alpha * x_j^2 * w)
      const alpha = 1.0;
      return hebbEta * (hebbXi * hebbXj - alpha * Math.pow(hebbXj, 2) * currentW);
    }
    return rawDelta;
  };

  const stepHebbSimulation = () => {
    const currentW = hebbHistory[hebbHistory.length - 1] || 0.5;
    const delta = calculateHebbDelta();
    const nextW = Math.max(0.01, Math.min(2.5, currentW + delta));
    setHebbHistory((prev) => [...prev.slice(-15), parseFloat(nextW.toFixed(3))]);
  };

  const resetHebb = () => {
    setHebbHistory([0.2, 0.25, 0.32]);
    setHebbXi(0.8);
    setHebbXj(0.75);
  };

  // --- STATE FOR STDP SIMULATOR ---
  const [deltaT, setDeltaT] = useState<number>(12); // ms (t_post - t_pre)
  const [stdpAplus, setStdpAplus] = useState<number>(1.0);
  const [stdpAminus, setStdpAminus] = useState<number>(0.65);
  const [stdpTauPlus, setStdpTauPlus] = useState<number>(16.8); // ms
  const [stdpTauMinus, setStdpTauMinus] = useState<number>(33.7); // ms
  const [isSpiking, setIsSpiking] = useState<boolean>(false);
  const [lastSpikeLog, setLastSpikeLog] = useState<string | null>(null);

  const calculateSTDP = (dt: number) => {
    if (dt > 0) {
      return stdpAplus * Math.exp(-dt / stdpTauPlus);
    } else if (dt < 0) {
      return -stdpAminus * Math.exp(dt / stdpTauMinus);
    }
    return 0;
  };

  const currentStdpDelta = calculateSTDP(deltaT);

  const triggerSpikePair = () => {
    setIsSpiking(true);
    const mode = deltaT > 0 ? 'CAUSAL LTP (Pre → Post)' : deltaT < 0 ? 'ANTI-CAUSAL LTD (Post → Pre)' : 'COINCIDENT ZERO';
    setLastSpikeLog(`Spike arrival Δt = ${deltaT} ms. Synaptic weight adjustment: ${(currentStdpDelta * 100).toFixed(1)}% [${mode}]`);
    setTimeout(() => setIsSpiking(false), 900);
  };

  // --- STATE FOR HOMEOSTATIC SCALING VS PRUNING SIMULATOR ---
  const initialSynapses = [
    { id: 1, name: 'S₁', weight: 0.85, active: true, firingRate: 48 },
    { id: 2, name: 'S₂', weight: 0.92, active: true, firingRate: 52 },
    { id: 3, name: 'S₃', weight: 0.12, active: true, firingRate: 4 },
    { id: 4, name: 'S₄', weight: 0.65, active: true, firingRate: 35 },
    { id: 5, name: 'S₅', weight: 0.08, active: true, firingRate: 2 },
    { id: 6, name: 'S₆', weight: 0.78, active: true, firingRate: 42 },
    { id: 7, name: 'S₇', weight: 0.18, active: true, firingRate: 8 },
    { id: 8, name: 'S₈', weight: 0.55, active: true, firingRate: 28 },
    { id: 9, name: 'S₉', weight: 0.05, active: true, firingRate: 1 },
    { id: 10, name: 'S₁₀', weight: 0.88, active: true, firingRate: 49 },
    { id: 11, name: 'S₁₁', weight: 0.14, active: true, firingRate: 5 },
    { id: 12, name: 'S₁₂', weight: 0.72, active: true, firingRate: 39 },
  ];
  const [synapses, setSynapses] = useState(initialSynapses);
  const [targetFiringRate, setTargetFiringRate] = useState<number>(30); // Hz
  const [pruningThreshold, setPruningThreshold] = useState<number>(0.15);
  const [regulationAction, setRegulationAction] = useState<string>('Ready for simulation');

  const currentMeanFiring = synapses.filter((s) => s.active).length > 0
    ? synapses.filter((s) => s.active).reduce((sum, s) => sum + s.firingRate, 0) / synapses.filter((s) => s.active).length
    : 0;

  // Apply Hebbian Runaway Excitation
  const applyRunawayExcitation = () => {
    setSynapses((prev) =>
      prev.map((s) => {
        if (!s.active) return s;
        const newW = Math.min(1.8, s.weight * 1.45 + 0.1);
        const newF = Math.round(s.firingRate * 1.5 + 8);
        return { ...s, weight: parseFloat(newW.toFixed(2)), firingRate: newF };
      })
    );
    setRegulationAction('⚡ Runaway positive feedback applied: Synaptic weights & firing rates expanded.');
  };

  // Apply Turrigiano Multiplicative Scaling: w_i = w_i * (a_target / a_mean)^gamma
  const applyHomeostaticScaling = () => {
    const mean = currentMeanFiring;
    if (mean === 0) return;
    const scalingFactor = Math.pow(targetFiringRate / mean, 0.7);
    setSynapses((prev) =>
      prev.map((s) => {
        if (!s.active) return s;
        const scaledW = Math.max(0.02, Math.min(1.5, s.weight * scalingFactor));
        const scaledF = Math.round(Math.max(1, s.firingRate * scalingFactor));
        return { ...s, weight: parseFloat(scaledW.toFixed(2)), firingRate: scaledF };
      })
    );
    setRegulationAction(`⚖️ Homeostatic multiplicative scaling applied (factor = ${scalingFactor.toFixed(2)}x). Mean firing restored toward ${targetFiringRate} Hz.`);
  };

  // Apply Structural Pruning: cull spines with weight < pruningThreshold
  const applyStructuralPruning = () => {
    let culledCount = 0;
    setSynapses((prev) =>
      prev.map((s) => {
        if (s.active && s.weight < pruningThreshold) {
          culledCount++;
          return { ...s, active: false, firingRate: 0 };
        }
        return s;
      })
    );
    setRegulationAction(`✂️ Developmental structural pruning executed: ${culledCount} weak/noisy spines below θ = ${pruningThreshold} eliminated by microglial phagocytosis.`);
  };

  const resetSynapseNetwork = () => {
    setSynapses(initialSynapses);
    setRegulationAction('Network reset to baseline developmental configuration.');
  };

  return (
    <div className="space-y-6">
      {/* Header and Principle Selector */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 sm:p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-800/60">
                SECTION 2 // HISTORICAL FOUNDATIONS
              </span>
              <span className="text-slate-400">• Hebb (1949), STDP, Turrigiano (1998), Chechik (1998)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Historical Neuroplastic Principles & Biophysical Formalisms
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl">
              Cellular mechanisms governing synaptic efficacy, from coincident associative rate coding to millisecond spike timing and homeostatic network stabilization.
            </p>
          </div>

          {/* Principle Selector Tabs */}
          <div className="flex items-center bg-slate-950 rounded-lg p-1 border border-slate-800 text-xs">
            <button
              onClick={() => setActivePrinciple('hebbian')}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                activePrinciple === 'hebbian'
                  ? 'bg-cyan-900/70 text-cyan-200 border border-cyan-700/60'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              1. Hebbian Associative
            </button>
            <button
              onClick={() => setActivePrinciple('stdp')}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                activePrinciple === 'stdp'
                  ? 'bg-cyan-900/70 text-cyan-200 border border-cyan-700/60'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              2. STDP (Markram / Bi & Poo)
            </button>
            <button
              onClick={() => setActivePrinciple('homeostasis_pruning')}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                activePrinciple === 'homeostasis_pruning'
                  ? 'bg-cyan-900/70 text-cyan-200 border border-cyan-700/60'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              3. Scaling vs. Pruning
            </button>
          </div>
        </div>

        {/* Quick Ground-Truth Principles Summary Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4 pt-2">
          {NEUROPLASTIC_PRINCIPLES.slice(0, 3).map((p) => (
            <div
              key={p.id}
              onClick={() => {
                if (p.id === 'hebbian_associative') setActivePrinciple('hebbian');
                else if (p.id === 'stdp') setActivePrinciple('stdp');
                else setActivePrinciple('homeostasis_pruning');
              }}
              className={`p-3 rounded-lg border cursor-pointer transition-all ${
                (activePrinciple === 'hebbian' && p.id === 'hebbian_associative') ||
                (activePrinciple === 'stdp' && p.id === 'stdp') ||
                (activePrinciple === 'homeostasis_pruning' && p.id === 'homeostatic_scaling')
                  ? 'bg-cyan-950/40 border-cyan-500/50 ring-1 ring-cyan-500/30'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-cyan-400">
                <span>{p.year}</span>
                <span className="text-slate-400">{p.investigators[0].split('(')[0]}</span>
              </div>
              <div className="font-bold text-white text-sm mt-1">{p.title}</div>
              <div className="text-xs text-slate-400 mt-1 line-clamp-2">{p.keyAxiom}</div>
              <div className="mt-2 pt-2 border-t border-slate-800/80 text-cyan-300 text-center font-mono text-xs">
                <MathView math={p.formalism.split('\\begin')[0].split(',')[0]} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. HEBBIAN ASSOCIATIVE SIMULATOR */}
      {/* ========================================================================= */}
      {activePrinciple === 'hebbian' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel: Scientific Theory & Formalism */}
          <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>THE HEBBIAN CO-ACTIVATION POSTULATE</span>
            </div>

            <h3 className="text-lg font-bold text-white">
              Donald O. Hebb (1949) & Carla Shatz (1992)
            </h3>

            <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-800/40 text-emerald-200 text-xs leading-relaxed italic">
              "When an axon of cell A is near enough to excite cell B and repeatedly or persistently takes part in firing it, some growth process or metabolic change takes place in one or both cells such that A's efficiency, as one of the cells firing B, is increased."
              <div className="not-italic text-right text-[11px] font-mono text-emerald-400 mt-1">
                — Donald O. Hebb (1949)
              </div>
            </div>

            <div className="p-3 rounded-lg bg-cyan-950/30 border border-cyan-800/40 text-cyan-200 text-xs leading-relaxed font-serif italic text-center">
              "Cells that fire together, wire together."
              <div className="not-italic text-right text-[11px] font-mono text-cyan-400 mt-0.5">
                — Carla J. Shatz (1992)
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <p className="font-semibold text-white">Mathematical Formalisms:</p>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-2">
                <div className="text-[11px] font-mono text-slate-400">Standard Hebbian Correlation:</div>
                <div className="text-cyan-300 text-center py-1">
                  <MathView math="\Delta w_{ij} = \eta \cdot x_i \cdot x_j" block />
                </div>
                <div className="text-[11px] font-mono text-slate-400 border-t border-slate-800 pt-2">
                  Oja's Normalized Rule (1982) preventing explosive divergence:
                </div>
                <div className="text-emerald-300 text-center py-1">
                  <MathView math="\Delta w_{ij} = \eta \left( x_i x_j - \alpha x_j^2 w_{ij} \right)" block />
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-400 space-y-1.5 border-t border-slate-800 pt-3">
              <div className="font-semibold text-slate-300">Biophysical Substrate Reality:</div>
              <p className="leading-relaxed">
                Coincident depolarization expels the extracellular <MathView math="\text{Mg}^{2+}" /> block from NMDA receptors, allowing massive <MathView math="\text{Ca}^{2+}" /> influx. This activates CaMKII, driving exocytosis of AMPA receptor vesicles into the postsynaptic density (PSD-95) and increasing single-channel conductance.
              </p>
            </div>
          </div>

          {/* Right Panel: Interactive Hebbian Sandbox */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h4 className="font-bold text-white text-base">Interactive Synaptic Weight Trajectory</h4>
                <p className="text-xs text-slate-400">Simulate pre/post co-activation and observe synaptic efficacy modification</p>
              </div>
              <button
                onClick={resetHebb}
                className="flex items-center gap-1 text-xs text-slate-400 hover:text-white px-2.5 py-1 rounded bg-slate-800 border border-slate-700 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Sliders and Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
              <div>
                <div className="flex justify-between font-mono mb-1 text-slate-300">
                  <span>Pre-Synaptic (x_i):</span>
                  <span className="text-cyan-400 font-bold">{hebbXi.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={hebbXi}
                  onChange={(e) => setHebbXi(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono mb-1 text-slate-300">
                  <span>Post-Synaptic (x_j):</span>
                  <span className="text-emerald-400 font-bold">{hebbXj.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={hebbXj}
                  onChange={(e) => setHebbXj(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono mb-1 text-slate-300">
                  <span>Learning Rate (η):</span>
                  <span className="text-purple-400 font-bold">{hebbEta.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.01"
                  max="0.5"
                  step="0.01"
                  value={hebbEta}
                  onChange={(e) => setHebbEta(parseFloat(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Oja's Toggle & Step Button */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hebbUseOja}
                  onChange={(e) => setHebbUseOja(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500"
                />
                <span>Enable Oja's Normalization Factor <MathView math="(-\alpha x_j^2 w)" /></span>
              </label>

              <button
                onClick={stepHebbSimulation}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-950 transition-all active:scale-95"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Simulate Co-Activation Epoch (+Δw)</span>
              </button>
            </div>

            {/* Calculated Step Readout */}
            <div className="bg-slate-950/90 border border-cyan-900/40 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div>
                <div className="text-slate-400 font-mono">INSTANTANEOUS DELTA PER EPOCH:</div>
                <div className="text-lg font-bold font-mono text-cyan-300 mt-0.5">
                  Δw = {calculateHebbDelta() >= 0 ? '+' : ''}{calculateHebbDelta().toFixed(4)}
                </div>
              </div>

              <div>
                <div className="text-slate-400 font-mono">CURRENT SYNAPTIC WEIGHT (w_ij):</div>
                <div className="text-2xl font-bold font-mono text-emerald-400 mt-0.5">
                  {hebbHistory[hebbHistory.length - 1]?.toFixed(3)}
                </div>
              </div>

              <div className="text-[11px] text-slate-400 max-w-[200px] text-right">
                {hebbXi * hebbXj > 0.4 ? (
                  <span className="text-emerald-400 font-medium">✓ High Co-Activation: Potentiating</span>
                ) : (
                  <span className="text-amber-400 font-medium">Low Co-Activation: Sub-threshold</span>
                )}
              </div>
            </div>

            {/* Weight Evolution History Chart */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Weight History Over Epochs (N = {hebbHistory.length}):</span>
                <span>Max: 2.50</span>
              </div>
              <div className="h-32 bg-slate-950 border border-slate-800 rounded-lg p-3 flex items-end gap-1.5 overflow-hidden">
                {hebbHistory.map((val, idx) => {
                  const heightPercent = Math.min(100, Math.max(5, (val / 2.0) * 100));
                  return (
                    <div
                      key={idx}
                      className="flex-1 flex flex-col items-center group relative h-full justify-end"
                    >
                      <div
                        style={{ height: `${heightPercent}%` }}
                        className={`w-full rounded-t transition-all ${
                          idx === hebbHistory.length - 1
                            ? 'bg-gradient-to-t from-emerald-600 to-cyan-400 shadow-lg shadow-cyan-500/20'
                            : 'bg-slate-700 hover:bg-slate-600'
                        }`}
                      />
                      <span className="absolute -top-7 opacity-0 group-hover:opacity-100 bg-slate-800 text-[10px] font-mono text-cyan-300 px-1 py-0.5 rounded pointer-events-none transition-opacity whitespace-nowrap z-10">
                        {val}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="text-[11px] text-slate-500 font-mono flex justify-between">
                <span>Initial: {hebbHistory[0]}</span>
                <span>Tenet I: Synchronous Iterative Reinforcement</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. SPIKE-TIMING-DEPENDENT PLASTICITY (STDP) SIMULATOR */}
      {/* ========================================================================= */}
      {activePrinciple === 'stdp' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel: STDP Theory & Temporal Window */}
          <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>TEMPORAL ASYMMETRY // MARKRAM & BI & POO</span>
            </div>

            <h3 className="text-lg font-bold text-white">
              Spike-Timing-Dependent Plasticity (STDP)
            </h3>

            <div className="text-xs text-slate-300 leading-relaxed space-y-2">
              <p>
                Demonstrated experimentally by <strong>Markram et al. (1997; Science)</strong> and <strong>Bi & Poo (1998; J. Neurosci)</strong>. Plasticity is governed not merely by average rate, but by the precise millisecond interval:
              </p>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center text-cyan-300 font-mono">
                <MathView math="\Delta t = t_{\text{post}} - t_{\text{pre}}" />
              </div>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-slate-400">Piecewise Exponential STDP Window:</div>
              <div className="text-cyan-300 text-xs">
                <MathView
                  math="W(\Delta t) = \begin{cases} A_+ e^{-\Delta t / \tau_+} & \text{if } \Delta t > 0 \quad (\text{LTP}) \\ -A_- e^{\Delta t / \tau_-} & \text{if } \Delta t < 0 \quad (\text{LTD}) \end{cases}"
                  block
                />
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-800/40 text-emerald-200">
                <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Causal Window (Δt &gt; 0): Pre fires BEFORE Post</span>
                </div>
                <p className="mt-1 leading-snug">
                  Presynaptic EPSP arrives before the postsynaptic action potential backpropagates into the dendrite. Intense calcium spike opens NMDA receptors, triggering <strong>Long-Term Potentiation (LTP)</strong>.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-rose-950/30 border border-rose-800/40 text-rose-200">
                <div className="font-bold text-rose-400 flex items-center gap-1.5">
                  <Scissors className="w-3.5 h-3.5" />
                  <span>Anti-Causal Window (Δt &lt; 0): Post fires BEFORE Pre</span>
                </div>
                <p className="mt-1 leading-snug">
                  The postsynaptic neuron fires independently without presynaptic causation. When the presynaptic glutamate arrives late, low-amplitude sustained calcium triggers calcineurin and <strong>Long-Term Depression (LTD)</strong>.
                </p>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-400">
              <span className="font-semibold text-slate-300">Cybernetic Parallel (Tenet II):</span>
              <p className="mt-1">
                Rigorous human scoping must precede machine generation (<MathView math="\Delta t > 0" />) to constrain next-token entropy. When generation precedes problem scoping (<MathView math="\Delta t < 0" />), hallucination entropy expands.
              </p>
            </div>
          </div>

          {/* Right Panel: Interactive STDP Oscilloscope */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h4 className="font-bold text-white text-base">STDP Temporal Kernel & Spike Oscilloscope</h4>
                <p className="text-xs text-slate-400">Adjust spike interval Δt to compute biophysical weight modification</p>
              </div>
              <button
                onClick={triggerSpikePair}
                disabled={isSpiking}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  isSpiking
                    ? 'bg-amber-600 text-white animate-pulse'
                    : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-md shadow-cyan-950'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>{isSpiking ? 'Spiking...' : 'Fire Spike Pair'}</span>
              </button>
            </div>

            {/* Slider for Δt */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-300">Spike Arrival Delta (Δt = t_post - t_pre):</span>
                <span className={`text-base font-bold px-2 py-0.5 rounded ${
                  deltaT > 0
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : deltaT < 0
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    : 'bg-slate-800 text-slate-300'
                }`}>
                  {deltaT > 0 ? `+${deltaT}` : deltaT} ms
                </span>
              </div>

              <input
                type="range"
                min="-50"
                max="50"
                step="1"
                value={deltaT}
                onChange={(e) => setDeltaT(parseInt(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />

              <div className="flex justify-between text-[11px] font-mono text-slate-500">
                <span className="text-rose-400">-50 ms (Anti-Causal LTD)</span>
                <span className="text-slate-400">0 ms</span>
                <span className="text-emerald-400">+50 ms (Causal LTP)</span>
              </div>

              {/* STDP Parameter Fine-Tuning */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-800 text-[10px] font-mono">
                <div>
                  <span className="text-emerald-400">A+ (LTP Peak): {stdpAplus.toFixed(2)}</span>
                  <input
                    type="range"
                    min="0.5"
                    max="1.5"
                    step="0.05"
                    value={stdpAplus}
                    onChange={(e) => setStdpAplus(parseFloat(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>
                <div>
                  <span className="text-rose-400">A- (LTD Peak): {stdpAminus.toFixed(2)}</span>
                  <input
                    type="range"
                    min="0.3"
                    max="1.2"
                    step="0.05"
                    value={stdpAminus}
                    onChange={(e) => setStdpAminus(parseFloat(e.target.value))}
                    className="w-full accent-rose-500"
                  />
                </div>
                <div>
                  <span className="text-emerald-300">τ+ (LTP Tau): {stdpTauPlus.toFixed(1)} ms</span>
                  <input
                    type="range"
                    min="8"
                    max="30"
                    step="0.5"
                    value={stdpTauPlus}
                    onChange={(e) => setStdpTauPlus(parseFloat(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>
                <div>
                  <span className="text-rose-300">τ- (LTD Tau): {stdpTauMinus.toFixed(1)} ms</span>
                  <input
                    type="range"
                    min="15"
                    max="50"
                    step="0.5"
                    value={stdpTauMinus}
                    onChange={(e) => setStdpTauMinus(parseFloat(e.target.value))}
                    className="w-full accent-rose-500"
                  />
                </div>
              </div>
            </div>

            {/* STDP Interactive SVG Graph Curve */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 relative overflow-hidden">
              <div className="text-[10px] font-mono text-slate-400 flex justify-between mb-1">
                <span>STDP Synaptic Efficacy Curve W(Δt)</span>
                <span className="text-cyan-400">Bi & Poo (1998) Parametrization</span>
              </div>

              <div className="h-44 w-full relative">
                <svg viewBox="-60 -1.2 120 2.4" className="w-full h-full overflow-visible">
                  <defs>
                    <linearGradient id={`${uniqueId}-ltpGrad`} x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                    </linearGradient>
                    <linearGradient id={`${uniqueId}-ltdGrad`} x1="0%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Axes */}
                  <line x1="-60" y1="0" x2="60" y2="0" stroke="#334155" strokeWidth="0.05" />
                  <line x1="0" y1="-1.2" x2="0" y2="1.2" stroke="#334155" strokeWidth="0.05" />

                  {/* Grid ticks */}
                  {[-40, -20, 20, 40].map((t) => (
                    <line key={t} x1={t} y1="-1.2" x2={t} y2="1.2" stroke="#1e293b" strokeWidth="0.03" strokeDasharray="0.5,0.5" />
                  ))}

                  {/* LTP Curve Path (dt > 0) */}
                  <path
                    d={`M 0.5 0 L 0.5 ${-stdpAplus} ${Array.from({ length: 60 }, (_, i) => {
                      const dt = i + 1;
                      const val = -calculateSTDP(dt);
                      return `L ${dt} ${val}`;
                    }).join(' ')} L 60 0 Z`}
                    fill={`url(#${uniqueId}-ltpGrad)`}
                  />
                  <path
                    d={`M 0.5 ${-stdpAplus} ${Array.from({ length: 60 }, (_, i) => {
                      const dt = i + 1;
                      const val = -calculateSTDP(dt);
                      return `L ${dt} ${val}`;
                    }).join(' ')}`}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="0.08"
                  />

                  {/* LTD Curve Path (dt < 0) */}
                  <path
                    d={`M -0.5 0 L -0.5 ${stdpAminus} ${Array.from({ length: 60 }, (_, i) => {
                      const dt = -(i + 1);
                      const val = -calculateSTDP(dt);
                      return `L ${dt} ${val}`;
                    }).join(' ')} L -60 0 Z`}
                    fill={`url(#${uniqueId}-ltdGrad)`}
                  />
                  <path
                    d={`M -0.5 ${stdpAminus} ${Array.from({ length: 60 }, (_, i) => {
                      const dt = -(i + 1);
                      const val = -calculateSTDP(dt);
                      return `L ${dt} ${val}`;
                    }).join(' ')}`}
                    fill="none"
                    stroke="#f43f5e"
                    strokeWidth="0.08"
                  />

                  {/* Current Delta Marker */}
                  <circle
                    cx={deltaT}
                    cy={-currentStdpDelta}
                    r="1.8"
                    fill={deltaT >= 0 ? '#34d399' : '#fb7185'}
                    stroke="#ffffff"
                    strokeWidth="0.3"
                  />
                  <line
                    x1={deltaT}
                    y1="0"
                    x2={deltaT}
                    y2={-currentStdpDelta}
                    stroke={deltaT >= 0 ? '#34d399' : '#fb7185'}
                    strokeWidth="0.06"
                    strokeDasharray="0.3,0.3"
                  />
                </svg>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mt-1">
                <span>LTD Zone (Depression)</span>
                <span className="text-white font-semibold">
                  Δt = {deltaT} ms ➔ Δw = {(currentStdpDelta * 100).toFixed(1)}%
                </span>
                <span>LTP Zone (Potentiation)</span>
              </div>
            </div>

            {/* Live Synaptic Event Readout */}
            <div className={`p-3.5 rounded-xl border transition-all text-xs ${
              deltaT > 0
                ? 'bg-emerald-950/40 border-emerald-800/50 text-emerald-200'
                : deltaT < 0
                ? 'bg-rose-950/40 border-rose-800/50 text-rose-200'
                : 'bg-slate-950 border-slate-800 text-slate-300'
            }`}>
              <div className="flex items-center justify-between font-mono font-semibold">
                <span>CURRENT SYNAPSE OUTCOME:</span>
                <span>{deltaT > 0 ? 'LONG-TERM POTENTIATION (LTP)' : deltaT < 0 ? 'LONG-TERM DEPRESSION (LTD)' : 'ZERO MODIFICATION'}</span>
              </div>
              <p className="mt-1 leading-relaxed">
                {deltaT > 0
                  ? `Pre-synaptic AP arrived ${deltaT} ms prior to post-synaptic firing. Coincident NMDA receptor activation drives AMPA insertion; synaptic connection reinforced by +${(currentStdpDelta * 100).toFixed(1)}%.`
                  : deltaT < 0
                  ? `Post-synaptic AP occurred ${Math.abs(deltaT)} ms BEFORE pre-synaptic glutamate release. Absence of causal coincidence triggers calcineurin; synapse efficacy penalized by ${(currentStdpDelta * 100).toFixed(1)}%.`
                  : 'Pre and post spikes are completely coincident.'}
              </p>
              {lastSpikeLog && (
                <div className="mt-2 pt-2 border-t border-slate-800/60 font-mono text-[11px] text-cyan-300">
                  Telemetry Event: {lastSpikeLog}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. HOMEOSTATIC SYNAPTIC SCALING VS STRUCTURAL DEVELOPMENTAL PRUNING */}
      {/* ========================================================================= */}
      {activePrinciple === 'homeostasis_pruning' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Turrigiano Scaling Explanation */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-purple-400">
                <span className="flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5" />
                  HOMEOSTATIC SYNAPTIC SCALING
                </span>
                <span>Turrigiano et al. (1998; Nature)</span>
              </div>
              <h3 className="text-base font-bold text-white">
                Multiplicative Quantal Amplitude Stabilization
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Hebbian plasticity is an inherently unstable positive-feedback process: active synapses get stronger, firing more, which in turn strengthens them further until saturation. Turrigiano et al. revealed that neocortical neurons preserve stability by <strong>multiplicatively scaling</strong> all incoming synaptic weights:
              </p>
              <div className="bg-slate-950 p-3 rounded-lg border border-purple-900/40 text-purple-300 text-center">
                <MathView math="w_i(t + \Delta t) = w_i(t) \cdot \left( \frac{a_{\text{target}}}{\bar{a}(t)} \right)^\gamma" block />
              </div>
              <div className="text-xs text-slate-400">
                <strong>Critical Distinction:</strong> Multiplicative scaling preserves the <em>relative ratios</em> between synaptic weights (<MathView math="w_i / w_j" />), conserving stored associative memories while preventing epileptic runaway or total quiescence.
              </div>
            </div>

            {/* Huttenlocher & Chechik Pruning Explanation */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-amber-400">
                <span className="flex items-center gap-1.5">
                  <Scissors className="w-3.5 h-3.5" />
                  STRUCTURAL DEVELOPMENTAL PRUNING
                </span>
                <span>Huttenlocher (1979) & Chechik (1998)</span>
              </div>
              <h3 className="text-base font-bold text-white">
                Metabolic Culling of Low-Utility Spines
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Unlike functional scaling, structural pruning permanently destroys dendritic spines. Huttenlocher (1979) proved that human cerebral synaptic density peaks during early childhood (~1–2 years; <MathView math="\sim 1.5 \times 10^{14}" /> synapses) and is culled by <strong>40–50%</strong> through adolescence:
              </p>
              <div className="bg-slate-950 p-3 rounded-lg border border-amber-900/40 text-amber-300 text-center">
                <MathView math="\text{Spine Pruned} \iff w_i < \theta_{\text{prune}}, \quad \text{SNR}_{opt} = \arg\max \frac{\text{Signal}}{\text{Energy}}" block />
              </div>
              <div className="text-xs text-slate-400">
                <strong>Computational Proof:</strong> Chechik et al. (1998; Neural Computation) proved that pruning weak, noisy synapses maximizes associative retrieval capacity under metabolic glucose bounds.
              </div>
            </div>
          </div>

          {/* Interactive Multi-Synapse Array Simulator */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <h4 className="font-bold text-white text-base">
                  Dual-Regulator Simulator: Multiplicative Scaling vs. Structural Pruning
                </h4>
                <p className="text-xs text-slate-400">
                  Observe 12 dendritic spines undergoing Hebbian runaway excitation, homeostatic normalization, or microglial pruning
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={resetSynapseNetwork}
                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-white px-2.5 py-1 rounded bg-slate-800 border border-slate-700 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Synapses</span>
                </button>
              </div>
            </div>

            {/* Network State Readouts */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs font-mono">
              <div>
                <span className="text-slate-400">ACTIVE SPINES:</span>
                <div className="text-base font-bold text-white">
                  {synapses.filter((s) => s.active).length} / 12
                  <span className="text-[10px] text-slate-500 ml-1">
                    ({((synapses.filter((s) => s.active).length / 12) * 100).toFixed(0)}%)
                  </span>
                </div>
              </div>

              <div>
                <span className="text-slate-400">MEAN FIRING RATE:</span>
                <div className={`text-base font-bold ${
                  currentMeanFiring > targetFiringRate * 1.3
                    ? 'text-rose-400'
                    : currentMeanFiring < targetFiringRate * 0.7
                    ? 'text-amber-400'
                    : 'text-emerald-400'
                }`}>
                  {currentMeanFiring.toFixed(1)} Hz
                  <span className="text-[10px] text-slate-400 ml-1">(Target: {targetFiringRate} Hz)</span>
                </div>
              </div>

              <div>
                <span className="text-slate-400">PRUNE THRESHOLD (θ):</span>
                <div className="text-base font-bold text-amber-400">
                  {pruningThreshold.toFixed(2)}
                </div>
              </div>

              <div>
                <span className="text-slate-400">REGULATION STATUS:</span>
                <div className="text-[11px] font-sans text-cyan-300 font-semibold truncate">
                  {regulationAction}
                </div>
              </div>
            </div>

            {/* Interactive Synapse Bar Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 lg:grid-cols-12 gap-2 pt-2">
              {synapses.map((s) => (
                <div
                  key={s.id}
                  className={`p-2.5 rounded-lg border text-center transition-all ${
                    !s.active
                      ? 'bg-slate-950/40 border-slate-900 opacity-30 grayscale'
                      : s.weight > 1.0
                      ? 'bg-rose-950/30 border-rose-800/50 text-rose-300'
                      : s.weight < pruningThreshold
                      ? 'bg-amber-950/30 border-amber-800/50 text-amber-300'
                      : 'bg-slate-950 border-slate-800 text-slate-200'
                  }`}
                >
                  <div className="text-[10px] font-mono text-slate-400">{s.name}</div>
                  <div className="h-20 bg-slate-900 rounded my-1.5 flex flex-col justify-end p-0.5 overflow-hidden">
                    {s.active ? (
                      <div
                        style={{ height: `${Math.min(100, (s.weight / 1.5) * 100)}%` }}
                        className={`w-full rounded-t transition-all ${
                          s.weight > 1.0
                            ? 'bg-rose-500'
                            : s.weight < pruningThreshold
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                        }`}
                      />
                    ) : (
                      <div className="text-[9px] text-slate-600 font-mono text-center py-6">PRUNED</div>
                    )}
                  </div>
                  <div className="text-xs font-bold font-mono">
                    {s.active ? s.weight.toFixed(2) : '0.00'}
                  </div>
                  <div className="text-[10px] font-mono text-slate-400">
                    {s.active ? `${s.firingRate} Hz` : 'Culled'}
                  </div>
                </div>
              ))}
            </div>

            {/* Simulation Action Triggers */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
              <div className="flex items-center flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-mono">Target Rate:</span>
                  <input
                    type="range"
                    min="15"
                    max="60"
                    value={targetFiringRate}
                    onChange={(e) => setTargetFiringRate(parseInt(e.target.value))}
                    className="w-24 accent-purple-500"
                  />
                  <span className="text-xs font-mono text-purple-300">{targetFiringRate} Hz</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-mono">Prune θ:</span>
                  <input
                    type="range"
                    min="0.05"
                    max="0.40"
                    step="0.01"
                    value={pruningThreshold}
                    onChange={(e) => setPruningThreshold(parseFloat(e.target.value))}
                    className="w-24 accent-amber-500"
                  />
                  <span className="text-xs font-mono text-amber-300">{pruningThreshold.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex items-center flex-wrap gap-2">
                <button
                  onClick={applyRunawayExcitation}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-rose-600 hover:bg-rose-500 text-white shadow-sm transition-colors"
                >
                  1. Trigger Runaway Excitation (Hebb)
                </button>
                <button
                  onClick={applyHomeostaticScaling}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-purple-600 hover:bg-purple-500 text-white shadow-sm transition-colors"
                >
                  2. Apply Homeostatic Scaling (Turrigiano)
                </button>
                <button
                  onClick={applyStructuralPruning}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-amber-600 hover:bg-amber-500 text-white shadow-sm transition-colors"
                >
                  3. Apply Structural Pruning (Chechik)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
