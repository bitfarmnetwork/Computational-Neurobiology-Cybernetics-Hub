import React, { useState } from 'react';
import { MathView } from './MathView';
import { SYSTEM_METADATA } from '../data/taxonomyData';
import { 
  Zap, 
  Database, 
  Clock
} from 'lucide-react';

export const BiophysicalCalculator: React.FC = () => {
  // --- KV-CACHE CALCULATOR STATE ---
  // Formula: 2 * L * H_kv * D_head * Batch * SeqLen * PrecisionBytes
  const [layers, setLayers] = useState<number>(32);
  const [kvHeads, setKvHeads] = useState<number>(8); // Grouped Query Attention (GQA)
  const headDim = 128;
  const [seqLen, setSeqLen] = useState<number>(32768); // 32k context
  const batchSize = 1;
  const [precisionBytes, setPrecisionBytes] = useState<number>(2); // 2 bytes for FP16/BF16, 1 for FP8

  const calculateKvCacheBytes = () => {
    return 2 * layers * kvHeads * headDim * batchSize * seqLen * precisionBytes;
  };

  const kvCacheGB = calculateKvCacheBytes() / (1024 * 1024 * 1024);

  // --- TRANSMISSION VELOCITY STATE ---
  const [distanceMm, setDistanceMm] = useState<number>(150); // 150 mm (15 cm, typical human hemispheric axonal tract)

  const unmyelinatedTimeMs = (distanceMm / 1000) / 1.0 * 1000; // 1 m/s = 1 mm/ms
  const myelinatedTimeMs = (distanceMm / 1000) / 50.0 * 1000; // 50 m/s saltatory
  const siliconTimeNs = (distanceMm / 1000) / (1.8e8) * 1e9; // ~1.8 * 10^8 m/s in copper

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 sm:p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-800/60">
                QUANTITATIVE SUBSTRATE BENCHMARK
              </span>
              <span className="text-slate-400">• Carbon Biophysics vs. Solid-State Accelerators</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Substrate Biophysical & Algorithmic Calculator
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl">
              Compute thermodynamic consumption, signal conduction delays, and dynamic KV-cache memory footprints under the static parameter constraint (<MathView math="\Delta \theta = 0" />).
            </p>
          </div>

          <div className="text-xs font-mono text-slate-400">
            <span>CANONICAL: </span>
            <span className="text-cyan-300 font-semibold">{SYSTEM_METADATA.shortToken}</span>
          </div>
        </div>
      </div>

      {/* Grid of 3 Interactive Calculators */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ========================================================================= */}
        {/* 1. KV-CACHE MEMORY FOOTPRINT (Δθ = 0) */}
        {/* ========================================================================= */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-purple-400 border-b border-slate-800 pb-2">
              <span className="flex items-center gap-1.5 font-bold">
                <Database className="w-4 h-4 text-purple-400" />
                KV-CACHE DYNAMICS (Δθ = 0)
              </span>
              <span className="text-[10px] bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                Table 1 Row 5
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              In silicon accelerators, weights are fixed (<MathView math="\Delta \theta = 0" />). All in-session operational adaptation is stored transiently inside high-bandwidth GPU memory (HBM) as key-value tensors:
            </p>

            <div className="bg-slate-950 p-2.5 rounded-lg border border-purple-900/40 text-[11px] text-purple-300 text-center">
              <MathView math="M_{\text{KV}} = 2 \cdot L \cdot H_{kv} \cdot D_h \cdot B \cdot S \cdot \text{bytes}" block />
            </div>

            {/* Sliders */}
            <div className="space-y-2.5 text-xs font-mono">
              <div>
                <div className="flex justify-between text-slate-300">
                  <span>Context Tokens (S):</span>
                  <span className="text-cyan-400 font-bold">{seqLen.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="2048"
                  max="131072"
                  step="2048"
                  value={seqLen}
                  onChange={(e) => setSeqLen(parseInt(e.target.value))}
                  className="w-full accent-cyan-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-300">
                  <span>Transformer Layers (L):</span>
                  <span className="text-purple-400 font-bold">{layers}</span>
                </div>
                <input
                  type="range"
                  min="16"
                  max="80"
                  step="4"
                  value={layers}
                  onChange={(e) => setLayers(parseInt(e.target.value))}
                  className="w-full accent-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <span className="text-[11px] text-slate-400 block">KV Heads:</span>
                  <select
                    value={kvHeads}
                    onChange={(e) => setKvHeads(parseInt(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-slate-200 text-xs"
                  >
                    <option value={4}>4 (GQA)</option>
                    <option value={8}>8 (Standard)</option>
                    <option value={16}>16 (MHA)</option>
                    <option value={32}>32 (Full)</option>
                  </select>
                </div>

                <div>
                  <span className="text-[11px] text-slate-400 block">Precision:</span>
                  <select
                    value={precisionBytes}
                    onChange={(e) => setPrecisionBytes(parseInt(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-slate-200 text-xs"
                  >
                    <option value={1}>FP8 (1 byte)</option>
                    <option value={2}>FP16/BF16 (2 bytes)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Result Readout */}
          <div className="bg-purple-950/30 border border-purple-800/50 rounded-xl p-3.5 text-xs space-y-1">
            <div className="flex justify-between font-mono text-purple-300">
              <span>REQUIRED HBM CAPACITY:</span>
              <span className="text-base font-bold text-white">{kvCacheGB.toFixed(2)} GB</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-snug">
              At {seqLen.toLocaleString()} tokens, ephemeral attention state consumes {kvCacheGB.toFixed(2)} GB of VRAM. This state vanishes instantly upon session termination.
            </p>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. THERMODYNAMICS & POWER PROFILE */}
        {/* ========================================================================= */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-emerald-400 border-b border-slate-800 pb-2">
              <span className="flex items-center gap-1.5 font-bold">
                <Zap className="w-4 h-4 text-emerald-400" />
                POWER & ENERGETIC PROFILES
              </span>
              <span className="text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Table 1 Row 2
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Biological wetware achieves a thermodynamic efficiency unreachable by current CMOS silicon:
            </p>

            <div className="space-y-2 text-xs">
              <div className="bg-emerald-950/30 border border-emerald-900/40 p-2.5 rounded-lg flex items-center justify-between">
                <div>
                  <div className="font-bold text-emerald-300">Carbon Synaptic Event:</div>
                  <div className="text-[10px] text-slate-400">Lipid vesicle & ion channel gating</div>
                </div>
                <div className="font-mono text-emerald-400 text-sm font-bold">~1–10 fJ (10⁻¹⁵ J)</div>
              </div>

              <div className="bg-blue-950/30 border border-blue-900/40 p-2.5 rounded-lg flex items-center justify-between">
                <div>
                  <div className="font-bold text-blue-300">Silicon Floating-Point MAC:</div>
                  <div className="text-[10px] text-slate-400">FP16 / FP8 Tensor Core</div>
                </div>
                <div className="font-mono text-blue-400 text-sm font-bold">~1–5 pJ (10⁻¹² J)</div>
              </div>
            </div>

            <div className="text-xs text-slate-300 pt-1 space-y-2">
              <div className="font-mono text-[11px] text-slate-400">Operational Comparison:</div>
              <div className="grid grid-cols-2 gap-2 text-center text-xs">
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <div className="text-emerald-400 font-bold font-mono">~20 W Total</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Human Brain (86B neurons, 10¹⁴ synapses)</div>
                </div>
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <div className="text-amber-400 font-bold font-mono">700–1,200 W</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Single Discrete GPU (H100 / B200)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-950 border border-emerald-900/40 rounded-xl p-3.5 text-xs text-slate-300 space-y-1">
            <span className="font-bold text-emerald-400 font-mono">Thermodynamic Advantage:</span>
            <p className="text-[11px] text-slate-400 leading-snug">
              The human brain operates at approximately <strong>1,000× higher thermodynamic efficiency</strong> per functional connection than modern semiconductor tensor hardware.
            </p>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. TRANSMISSION VELOCITIES & CONDUCTION */}
        {/* ========================================================================= */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-cyan-400 border-b border-slate-800 pb-2">
              <span className="flex items-center gap-1.5 font-bold">
                <Clock className="w-4 h-4 text-cyan-400" />
                TRANSMISSION DYNAMICS
              </span>
              <span className="text-[10px] bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                Table 1 Row 3
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Axonal conduction vs. quasi-luminal electromagnetic signal propagation:
            </p>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between text-slate-300">
                <span>Conduction Distance:</span>
                <span className="text-cyan-400 font-bold">{distanceMm} mm ({distanceMm / 10} cm)</span>
              </div>
              <input
                type="range"
                min="10"
                max="500"
                step="10"
                value={distanceMm}
                onChange={(e) => setDistanceMm(parseInt(e.target.value))}
                className="w-full accent-cyan-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>10 mm (Local cortex)</span>
                <span>150 mm (Hemispheric)</span>
                <span>500 mm (Spinal tract)</span>
              </div>
            </div>

            {/* Conduction Time Comparison Table */}
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-2 text-xs font-mono">
              <div className="flex justify-between text-slate-300">
                <span>Unmyelinated (1 m/s):</span>
                <span className="text-amber-400 font-bold">{unmyelinatedTimeMs.toFixed(1)} ms</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Myelinated (50 m/s):</span>
                <span className="text-emerald-400 font-bold">{myelinatedTimeMs.toFixed(2)} ms</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Chemical Synapse Delay:</span>
                <span className="text-slate-400">~1.0–5.0 ms</span>
              </div>
              <div className="flex justify-between text-slate-300 border-t border-slate-800 pt-1.5">
                <span>Silicon EM Wave (c / √ε_r):</span>
                <span className="text-cyan-300 font-bold">{siliconTimeNs.toFixed(2)} ns</span>
              </div>
            </div>
          </div>

          <div className="bg-cyan-950/30 border border-cyan-800/40 rounded-xl p-3.5 text-xs text-slate-300 space-y-1">
            <span className="font-bold text-cyan-400 font-mono">Impedance Pacing Paradox:</span>
            <p className="text-[11px] text-slate-400 leading-snug">
              Silicon signals travel <strong>1,000,000× faster</strong> than axonal spikes. Yet, in coupled bio-silicon workflows, the entire loop is strictly paced by human deliberative reaction time (~200–500 ms).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
