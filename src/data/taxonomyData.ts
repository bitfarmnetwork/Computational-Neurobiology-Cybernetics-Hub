import { Table1Row, PlasticityPrinciple, BioSiliconTenet, CorpusCallosumNode } from '../types/taxonomy';

export const SYSTEM_METADATA = {
  title: 'Hebbian Cybernetics: Systematic Substrate Taxonomy (Carbon vs. Silicon)',
  paperTitle: 'Bio-Silicon Synaptism: An Ontological Framework for Human-AI Co-Evolution',
  paperSubtitle: 'A Conceptual Perspective on Extending Neuroplastic Principles to Synthetic Cognitive Systems',
  author: 'Faiz bin Suhaimi',
  affiliation: 'Independent Cognitive Cybernetics Researcher',
  orcid: '0009-0007-9023-5370',
  orcidUrl: 'https://orcid.org/0009-0007-9023-5370',
  doi: '10.5281/zenodo.25536954',
  doiUrl: 'https://doi.org/10.5281/zenodo.25536954',
  date: 'December 22, 2026',
  canonicalToken: 'REF: 26270x2048rsa1988-H',
  shortToken: 'REF: 26270x2048rsa1988',
  repository: 'Zenodo Open Science Archive',
  telemetryStatus: 'VALIDATED // SUBSTRATE_PARITY_ACTIVE',
  llmsTxtUrl: '/llms.txt',
};

// Direct reproduction and extension of Table 1 from Faiz bin Suhaimi (2026), Section 3
export const TABLE_1_DATA: Table1Row[] = [
  {
    id: 'physical_substrate',
    attribute: 'Physical Substrate',
    carbonModality: 'Lipid membranes, ionic channels, chemical synapses',
    siliconModality: 'Silicon FinFET/GAAFET electronic logic gates',
    coupledModality: 'Coupled bi-directional human-machine loop',
    category: 'physical',
    carbonMetrics: {
      label: 'Biological Wetware',
      value: 'Phospholipid bilayer (~4 nm), aqueous electrolyte (K+, Na+, Ca2+, Cl-)',
      formalism: 'C_m \\approx 1\\,\\mu\\text{F/cm}^2, \\quad I_{ion} = g_{Na}(V - E_{Na}) + g_K(V - E_K) + g_L(V - E_L)',
      notes: 'Self-assembling molecular membranes embedded with voltage-gated ion channels and GPCR metabotropic receptors. Stochastic vesicular release (quantal size q ~ 2000 glutamate molecules).'
    },
    siliconMetrics: {
      label: 'Solid-State Semiconductor',
      value: 'Gate-All-Around Nanosheet FETs (GAAFET) / 3nm FinFET, Cu/Co dual-damascene interconnects',
      formalism: 'I_{ds} \\approx \\mu C_{ox} \\frac{W}{L} \\left( (V_{gs} - V_{th})V_{ds} - \\frac{V_{ds}^2}{2} \\right)',
      notes: 'Monolithic lithographic crystalline silicon dice, high-k metal gates (HfO2), through-silicon vias (TSVs), microbump interconnects, wafer-scale packaging.'
    },
    coupledSynthesis: {
      mechanism: 'Cybernetic In-Context Loop',
      implication: 'Cross-substrate integration mediating human neuromuscular keyboard/pointer transduction into high-bandwidth discrete electronic digital packets.',
      paperQuote: 'Coupled bi-directional human-machine loop bridging situated biological reasoning with high-dimensional vector spaces.'
    }
  },
  {
    id: 'power_profile',
    attribute: 'Power Profile',
    carbonModality: '~20 Watts (Metabolic glucose supply)',
    siliconModality: '~300–1,200+ Watts per discrete accelerator module',
    coupledModality: 'Asymmetric coupling (Low-power steering / Scaled matrix compute)',
    category: 'energetic',
    carbonMetrics: {
      label: 'Human Cerebral Basal Budget',
      value: '~20 W (100–120 g glucose/day, ~20% total bodily basal metabolic rate)',
      formalism: 'E_{syn} \\approx 10^{-15}\\text{ J} \\quad (1 - 10\\text{ fJ / synaptic transmission})',
      notes: 'Supports ~86 billion neurons and ~10^14 synapses. ~12 W dedicated to action potential propagation and postsynaptic potentials; ~8 W for cellular homeostasis and protein synthesis.'
    },
    siliconMetrics: {
      label: 'Accelerator Cluster Thermal Envelope',
      value: '300 W (TPU v5e) to 700 W (H100 SXM5) to 1,000–1,200 W (B200 NVL)',
      formalism: 'E_{MAC} \\approx 10^{-12}\\text{ J} \\quad (1 - 5\\text{ pJ / FP8 or FP16 MAC})',
      notes: 'Massive thermal dissipation requiring liquid cooling loops and power delivery networks (48V to <1V buck converters). Datacenter facilities operate at Megawatt scale (PUE 1.1–1.3).'
    },
    coupledSynthesis: {
      mechanism: 'Thermodynamic Asymmetric Steering',
      implication: 'An operator running on a 20 W biological engine directs and filters tensor computations executing across a multi-kilowatt silicon accelerator cluster.',
      paperQuote: 'Low-power biological teleology governs high-throughput computational tensor matrix contraction.'
    }
  },
  {
    id: 'transmission_dynamics',
    attribute: 'Transmission Dynamics',
    carbonModality: 'Conduction: 0.5–120 m/s; synaptic delay: ~1–5 ms',
    siliconModality: 'Signal velocity: fraction of c across electronic interconnects',
    coupledModality: 'Synchronized exchange (Biological cognitive pacing governing session)',
    category: 'temporal',
    carbonMetrics: {
      label: 'Biophysical Action Potentials',
      value: 'Unmyelinated: 0.5–2 m/s; Myelinated saltatory: 10–120 m/s',
      formalism: 'v \\propto \\sqrt{d} \\text{ (unmyelinated)}, \\quad v \\propto d \\text{ (myelinated)}',
      notes: 'Saltatory conduction mediated by Nodes of Ranvier. Chemical synaptic delay (~1–5 ms) governed by calcium influx, vesicle docking (SNARE complex), and neurotransmitter diffusion.'
    },
    siliconMetrics: {
      label: 'Electromagnetic Interconnect Propagation',
      value: '~1.5 × 10^8 to 2.0 × 10^8 m/s (~0.5–0.66 c in SiO2 / low-k dielectric)',
      formalism: 'v = \\frac{c}{\\sqrt{\\epsilon_r}}, \\quad \\tau_{RC} = R_{wire} C_{wire} \\approx \\text{picoseconds / mm}',
      notes: 'Signal propagation is nearly instantaneous across on-chip wires (<1 ns per mm), but governed by synchronous gigahertz clock gating (e.g., 1.5–2.5 GHz clock trees).'
    },
    coupledSynthesis: {
      mechanism: 'Pacing Impedance Matching',
      implication: 'Despite sub-nanosecond silicon execution, the coupled cybernetic loop is strictly bounded by human neurocognitive reaction intervals (200–500 ms) and deliberative pacing (1–10 s).',
      paperQuote: 'Synchronized exchange wherein biological cognitive pacing governs session interaction tempo.'
    }
  },
  {
    id: 'vulnerability_profile',
    attribute: 'Vulnerability Profile',
    carbonModality: 'Attention fatigue, working memory bottlenecks',
    siliconModality: 'Stochastic hallucinations, context compression limits',
    coupledModality: 'Coordination friction, domain skill atrophy',
    category: 'vulnerability',
    carbonMetrics: {
      label: 'Endogenous Neurocognitive Constraints',
      value: 'Miller 7±2 working memory chunks, synaptic adenosine accumulation, cognitive fatigue',
      formalism: '\\Delta \\text{Arousal} \\propto -k_{decay} t_{focus} + \\delta(\\text{Sleep/Rest})',
      notes: 'Susceptible to attentional lapse, emotional cognitive bias, confirmation bias, and physical exhaustion requiring sleep-dependent glymphatic metabolite clearance.'
    },
    siliconMetrics: {
      label: 'Autoregressive Generative Fragility',
      value: 'Hallucination rate, prompt drift, context window degradation, catastrophic forgetting',
      formalism: 'P(w_t \\mid w_{<t}) = \\text{softmax}\\left( \\frac{Q K^T}{\\sqrt{d_k}} \\right) V',
      notes: 'Autoregressive next-token sampling over compressed latent distributions exhibits ungrounded fabrication, quadratic context memory limits O(N^2), and complete absence of real-world stakes.'
    },
    coupledSynthesis: {
      mechanism: 'Compounded Failure Modes',
      implication: 'Over-reliance on automation risks cognitive skill decay (deskilling) and complacency, while communication overhead and misaligned mental models create friction.',
      paperQuote: 'Indiscriminate over-reliance risks cognitive complacency and the atrophy of foundational domain skills (citing Vaccaro et al., 2024).'
    }
  },
  {
    id: 'operational_adaptation',
    attribute: 'Operational Adaptation',
    carbonModality: 'Structural plasticity (LTP/LTD), neurogenesis',
    siliconModality: 'Inference KV-cache dynamic updates (Weights fixed: Δθ = 0)',
    coupledModality: 'In-Context Scaffolding: Task mental models ↔ Prompt context',
    category: 'operational',
    carbonMetrics: {
      label: 'Continuous In-Situ Rewiring',
      value: 'Long-Term Potentiation (LTP), Long-Term Depression (LTD), dendritic spine morphogenesis',
      formalism: '\\Delta w_{ij} = f(t_{post} - t_{pre}), \\quad \\text{Spine Volume } V_s \\propto w_{ij}',
      notes: 'Living wetware adapts continually. AMPA receptor insertion/endocytosis, actin cytoskeletal reorganization, retrograde endocannabinoid signaling, and hippocampal neurogenesis.'
    },
    siliconMetrics: {
      label: 'Static Parameter Forward Inference',
      value: 'Frozen parameter weights (Δθ = 0); non-recurrent ephemeral KV-cache state',
      formalism: '\\Delta \\theta = 0, \\quad M_{KV} = 2 \\times L \\times H_{kv} \\times D_h \\times B \\times S \\times 2\\text{ bytes}',
      notes: 'During deployment, zero gradient backpropagation occurs. Apparent plasticity is purely in-context activation dynamics inside ephemeral high-bandwidth GPU memory (HBM3e).'
    },
    coupledSynthesis: {
      mechanism: 'Bidirectional In-Context Dynamics',
      implication: 'Static silicon weights are dynamically modulated by human task framing, while structured silicon outputs provide an external cognitive scaffold reinforcing formal human decomposition.',
      paperQuote: 'Static inference parameters (Δθ = 0) are steered through transient in-context activations within the KV-cache.'
    }
  },
  {
    id: 'primary_role',
    attribute: 'Primary Role',
    carbonModality: 'Normative framing, goal setting, validation',
    siliconModality: 'High-dimensional syntactic extraction & search',
    coupledModality: 'Distributed Functional Cognitive System',
    category: 'functional',
    carbonMetrics: {
      label: 'Situated Evaluative Agency',
      value: 'Qualitative context evaluation, ethical prioritization, empirical falsification, teleology',
      formalism: '\\text{Teleological Goal } G = \\arg\\max_{\\pi} \\mathbb{E}[U(\\text{Human Values, Truth})]',
      notes: 'Human operator provides real-world embodiment, epistemic accountability, normative goal criteria, and semantic truth discernment.'
    },
    siliconMetrics: {
      label: 'Generative Tensor Retrieval',
      value: 'High-dimensional latent space exploration, grammatical traversal, combinatorial synthesis',
      formalism: '\\mathbf{y} = f_{\\theta}(\\mathbf{x}) \\quad \\text{over } \\mathbb{R}^{d_{model}}, \\quad d_{model} \\sim 4096 - 12288',
      notes: 'Silicon accelerator executes billions of FLOPs per millisecond, mapping text sequences into high-dimensional geometric manifolds for pattern retrieval.'
    },
    coupledSynthesis: {
      mechanism: 'Distributed Cognitive Assembly',
      implication: 'A composite cybernetic unit where neither carbon nor silicon attains full utility in isolation, functioning via an operational Synthetic Corpus Callosum.',
      paperQuote: 'Human intentionality and automated compute interact in disciplined, reciprocal alignment to establish a collaborative cybernetic system.'
    }
  }
];

// Historical Neuroplastic Principles from Faiz bin Suhaimi (2026), Section 2
export const NEUROPLASTIC_PRINCIPLES: PlasticityPrinciple[] = [
  {
    id: 'hebbian_associative',
    title: 'Associative Learning & Co-Activation',
    year: '1949 / 1992',
    investigators: ['Donald O. Hebb (1949)', 'Carla J. Shatz (1992)'],
    canonicalCitation: 'Hebb, D. O. (1949). The Organization of Behavior; Shatz, C. J. (1992). The Developing Brain.',
    formalism: '\\Delta w_{ij} = \\eta \\cdot x_i \\cdot x_j',
    biophysicalMechanism: 'Coincident depolarization of presynaptic terminal and postsynaptic dendritic spine releases magnesium (Mg2+) block from NMDA receptors, triggering Ca2+ influx and protein kinase activation (CaMKII). Carla Shatz summarized this as: "Cells that fire together, wire together."',
    siliconAnalogy: 'High-coherence analytical workflows emerge when human domain intuition and automated retrieval concurrently evaluate an identical problem manifold, establishing mutual operational reinforcement.',
    keyAxiom: 'Coincident temporal activation induces metabolic and structural reinforcement across the communication interface.'
  },
  {
    id: 'stdp',
    title: 'Spike-Timing-Dependent Plasticity (STDP)',
    year: '1997 / 1998',
    investigators: ['Henry Markram et al. (1997)', 'Guo-qiang Bi & Mu-ming Poo (1998)'],
    canonicalCitation: 'Markram et al. (1997). Science, 275(5297); Bi & Poo (1998). J. Neurosci., 18(24).',
    doi: '10.1126/science.275.5297.213',
    formalism: 'W(\\Delta t) = \\begin{cases} A_+ \\exp\\left(-\\frac{\\Delta t}{\\tau_+}\\right) & \\text{if } \\Delta t > 0 \\quad (\\text{LTP}) \\\ -A_- \\exp\\left(\\frac{\\Delta t}{\\tau_-}\\right) & \\text{if } \\Delta t < 0 \\quad (\\text{LTD}) \\end{cases}',
    biophysicalMechanism: 'Temporal asymmetry on a millisecond scale: presynaptic spike arriving 5–20 ms before postsynaptic action potential (Δt = t_post - t_pre > 0) causes Ca2+ influx through NMDA channels inducing Long-Term Potentiation (LTP). Conversely, if the postsynaptic cell fires before presynaptic arrival (Δt < 0), calcium dynamics activate protein phosphatases (calcineurin), inducing Long-Term Depression (LTD).',
    siliconAnalogy: 'Process ordering in prompt engineering: rigorous human problem specification and boundary constraints must precede automated generation (Δt > 0). When automated generation precedes human intentionality (Δt < 0), hallucination entropy expands and task drift occurs.',
    keyAxiom: 'Causality governs sign: Pre before Post potentiates; Post before Pre depresses.'
  },
  {
    id: 'homeostatic_scaling',
    title: 'Homeostatic Synaptic Scaling',
    year: '1998',
    investigators: ['Gina G. Turrigiano et al. (1998)'],
    canonicalCitation: 'Turrigiano et al. (1998). Activity-dependent scaling of quantal amplitude. Nature, 391(6670).',
    doi: '10.1038/36103',
    formalism: 'w_i(t + \\Delta t) = w_i(t) \\cdot \\left( \\frac{a_{\\text{target}}}{\\bar{a}(t)} \\right)^\\gamma',
    biophysicalMechanism: 'Negative feedback regulation that counteracts runaway excitation or silencing from Hebbian positive feedback. Cortical neurons monitor their own average firing rate over hours to days. When average activity exceeds a set point (a_target), the neuron multiplicatively scales down the quantal amplitude of all AMPA receptors, preserving relative synaptic weight ratios (wi / wj).',
    siliconAnalogy: 'Boundary defense and selective automation: preventing runaway reliance on AI generation. The human cognitive system must dynamically scale its baseline engagement to avoid cognitive complacency and skill loss while maintaining calibrated oversight.',
    keyAxiom: 'Multiplicative scaling preserves relative memory topologies while enforcing global dynamic stability.'
  },
  {
    id: 'structural_pruning',
    title: 'Structural Developmental Pruning',
    year: '1979 / 1998',
    investigators: ['Peter R. Huttenlocher (1979)', 'Gal Chechik, Isaac Meilijson, & Eytan Ruppin (1998)'],
    canonicalCitation: 'Huttenlocher (1979). Brain Res., 163(2); Chechik et al. (1998). Neural Computation, 10(7).',
    doi: '10.1162/089976698300017124',
    formalism: '\\text{Prune spine } i \\iff w_i < \\theta_{\\text{prune}}, \\quad \\text{SNR}_{opt} = \\arg\\max_{\\theta} \\frac{\\text{Signal Efficiency}}{\\text{Metabolic Overhead}}',
    biophysicalMechanism: 'The human cerebral cortex develops a massive surplus of synapses during infancy (~1.5 × 10^14 spines). From early childhood through adolescence, 40–50% of synapses are permanently removed by microglia-mediated phagocytosis. Inactive or low-efficiency spines are culled, maximizing network signal-to-noise ratio and metabolic efficiency.',
    siliconAnalogy: 'Selective pruning of extraneous automated outputs, prompt context pruning, and KV-cache compression. Preventing context bloat and eliminating spurious semantic tokens to focus inference capacity.',
    keyAxiom: 'Energetic optimization requires the deliberate, permanent elimination of low-utility connectivity.'
  }
];

// The Five Tenets of Bio-Silicon Synaptism from Faiz bin Suhaimi (2026), Section 4
export const BIO_SILICON_TENETS: BioSiliconTenet[] = [
  {
    number: 1,
    romanNumeral: 'Tenet I',
    title: 'The Law of Hybrid Co-Activation',
    biologicalAnalogy: 'Hebb (1949) & Shatz (1992): Cells that fire together, wire together. Persistent simultaneous activation forms functional circuits.',
    cyberneticOperationalization: 'Unassisted biological reasoning encounters working-memory bottlenecks (Miller 7±2), whereas automated generative models lack situated real-world stakes. High-coherence analytical output emerges when human domain intuition and automated retrieval concurrently evaluate an identical problem manifold, replacing passive delegation with synchronous interactive iteration.',
    failureMode: 'Passive task delegation or uncritical consumption, leading to hallucination acceptance and context detachment.',
    mitigationProtocol: 'Enforce synchronous, step-by-step co-reasoning workflows with immediate bidirectional evaluation.'
  },
  {
    number: 2,
    romanNumeral: 'Tenet II',
    title: 'Spike-Timing Alignment and Context Framing',
    biologicalAnalogy: 'STDP (Markram et al., 1997; Bi & Poo, 1998): Pre-synaptic spiking preceding post-synaptic firing induces LTP (Δt > 0); inverted order induces LTD (Δt < 0).',
    cyberneticOperationalization: 'Process order governs collaborative coherence. Rigorous human problem formulation, ontology scoping, and constraint specification must precede automated inference. Although hallucination is intrinsic to autoregressive token sampling over high-dimensional manifolds, upfront specification tightly constrains search entropy, preventing task drift.',
    failureMode: 'Inverted timing (requesting open-ended automated generation before defining criteria), yielding high-entropy confabulation.',
    mitigationProtocol: 'Mandate strict "Pre-Framing": define hypotheses, schema constraints, and verification predicates before executing model generation.'
  },
  {
    number: 3,
    romanNumeral: 'Tenet III',
    title: 'Bidirectional In-Context Dynamics',
    biologicalAnalogy: 'Co-adaptive reciprocity: changes in one node induce reciprocal structural or activation adjustments in the other.',
    cyberneticOperationalization: 'System coupling inevitably impacts both nodes. During inference, silicon model parameters remain strictly static (Δθ = 0); adaptive flexibility is mediated entirely via transient in-context activations within the KV-cache. Concurrently, regular interaction with structured outputs acts as an external cognitive scaffold (Clark & Chalmers, 1998) that reinforces human habits of formal logic decomposition.',
    failureMode: 'Treating the silicon node as an agent with persistent biological memory, misinterpreting KV-cache context for permanent parameter learning.',
    mitigationProtocol: 'Acknowledge Δθ = 0; consciously curate the in-context prompt state while leveraging structured outputs to refine human conceptual rigor.'
  },
  {
    number: 4,
    romanNumeral: 'Tenet IV',
    title: 'Boundary Maintenance via Selective Automation',
    biologicalAnalogy: 'Homeostatic scaling (Turrigiano et al., 1998) and structural pruning (Huttenlocher, 1979): preventing saturation and culling inefficient connections.',
    cyberneticOperationalization: 'Hybrid cognitive workflows require active boundary defense. Indiscriminate over-reliance on automated inference risks cognitive complacency and the atrophy of foundational domain skills. Sustainable collaboration mandates deliberate functional separation: computational parsing is assigned to silicon, while critical validation, counterfactual reasoning, and normative judgment are intentionally exercised and maintained in carbon wetware.',
    failureMode: 'Cognitive deskilling, atrophy of analytical intuition, and epistemic vulnerability through wholesale automation.',
    mitigationProtocol: 'Establish strict non-delegable cognitive zones: normative judgment, ethical framing, and ground-truth validation must remain biologically resident.'
  },
  {
    number: 5,
    romanNumeral: 'Tenet V',
    title: 'Emergent Collaborative Assemblies Under Conditioned Constraints',
    biologicalAnalogy: 'Hebbian cell assemblies: dispersed neuronal groups cohere through persistent temporal patterns to perform collective computation.',
    cyberneticOperationalization: 'Coordinated human-AI teams can function as distributed collaborative assemblies. However, superiority is not guaranteed; recent empirical meta-analyses (Vaccaro et al., 2024; Nature Human Behaviour) demonstrate that human-AI teams frequently underperform the best solo agent due to communication overhead, misplaced trust, or mutual error amplification. Synergistic assemblies emerge specifically under high-entropy exploratory analysis with rigorous expert human oversight.',
    failureMode: 'Assuming automated assistance unconditionally improves performance, ignoring communication friction and mutual error compounding.',
    mitigationProtocol: 'Deploy bio-silicon coupling selectively for exploratory, high-dimensional hypothesis generation under expert supervision, rather than routine low-uncertainty tasks.',
    empiricalCaveat: 'Vaccaro et al. (2024) meta-analysis: 370 experiments show human+AI only outperforms solo agent in conditioned domains with high complementarity.'
  }
];

// The Synthetic Corpus Callosum Metaphor from Faiz bin Suhaimi (2026), Section 5
export const CORPUS_CALLOSUM_NODES: CorpusCallosumNode[] = [
  {
    id: 'evaluative',
    title: 'Evaluative Module (Carbon Operator)',
    substrate: 'Carbon (Human)',
    roles: [
      'Normative teleology and ethical boundaries',
      'Qualitative context evaluation & real-world grounding',
      'Critical empirical verification & falsification',
      'Problem scoping, epistemic criteria & salience definition'
    ],
    latencyBandwidth: 'Deliberative cycle: 200 ms to 10 s; Low-frequency, deep semantic bandwidth',
    thermodynamicCost: '~20 W basal metabolic budget (~12 W active signaling)',
    failureMode: 'Attention fatigue, confirmation bias, working memory bottleneck (Miller 7±2)'
  },
  {
    id: 'conduit',
    title: 'Communicative Conduit (Synthetic Callosum)',
    substrate: 'Interface / Protocol',
    roles: [
      'Bidirectional prompt / response low-latency feedback loop',
      'Lexical serialization & tokenization / detokenization',
      'Context window formatting & structured JSON/Markdown schema validation',
      'Error back-channeling & interactive refinement prompts'
    ],
    latencyBandwidth: 'Round-trip latency: 50 ms to 2 s; Token stream rate: 30 to 200 tokens/s',
    thermodynamicCost: 'Micro-watt UI rendering + milliwatt network transmission',
    failureMode: 'Semantic impedance mismatch, prompt ambiguity, context compression truncations'
  },
  {
    id: 'generative',
    title: 'Generative Module (Silicon Accelerator)',
    substrate: 'Silicon (Accelerator)',
    roles: [
      'High-dimensional vector latent space navigation',
      'Syntactic pattern traversal & cross-domain correlation',
      'In-context candidate synthesis & combinatorial generation',
      'Scalable matrix evaluation & tensor contraction (FLOPs/s)'
    ],
    latencyBandwidth: 'Tens of teraflops/petaflops; Microsecond tensor core cycles; Frozen weights (Δθ = 0)',
    thermodynamicCost: '~300–1,200+ W per discrete accelerator module (Megawatt cluster scale)',
    failureMode: 'Stochastic hallucinations, prompt drift, lack of empirical physical embodiment'
  }
];

// Complete Scholarly Bibliography
export const SCHOLARLY_BIBLIOGRAPHY = [
  {
    citationKey: 'suhaimi2026biosilicon',
    authors: 'Suhaimi, Faiz bin',
    year: '2026',
    title: 'Bio-Silicon Synaptism: An Ontological Framework for Human-AI Co-Evolution',
    source: 'Zenodo Open Science Archive',
    doi: '10.5281/zenodo.25536954',
    doiUrl: 'https://doi.org/10.5281/zenodo.25536954',
    canonicalToken: 'REF: 26270x2048rsa1988-H',
    orcid: '0009-0007-9023-5370',
    type: 'Perspective Paper'
  },
  {
    citationKey: 'bi1998synaptic',
    authors: 'Bi, G. Q., & Poo, M. M.',
    year: '1998',
    title: 'Synaptic modifications in cultured hippocampal neurons: dependence on spike timing, synaptic strength, and postsynaptic cell type',
    source: 'Journal of Neuroscience, 18(24), 10464–10472',
    doi: '10.1523/JNEUROSCI.18-24-10464.1998',
    doiUrl: 'https://doi.org/10.1523/JNEUROSCI.18-24-10464.1998',
    type: 'Empirical Neurobiology'
  },
  {
    citationKey: 'markram1997regulation',
    authors: 'Markram, H., Lübke, J., Frotscher, M., & Sakmann, B.',
    year: '1997',
    title: 'Regulation of synaptic efficacy by coincidence of postsynaptic APs and EPSPs',
    source: 'Science, 275(5297), 213–215',
    doi: '10.1126/science.275.5297.213',
    doiUrl: 'https://doi.org/10.1126/science.275.5297.213',
    type: 'Biophysical Discovery'
  },
  {
    citationKey: 'turrigiano1998activity',
    authors: 'Turrigiano, G. G., Leslie, K. R., Desai, N. S., Rutherford, L. C., & Nelson, S. B.',
    year: '1998',
    title: 'Activity-dependent scaling of quantal amplitude in neocortical neurons',
    source: 'Nature, 391(6670), 892–896',
    doi: '10.1038/36103',
    doiUrl: 'https://doi.org/10.1038/36103',
    type: 'Homeostatic Neuroscience'
  },
  {
    citationKey: 'huttenlocher1979synaptic',
    authors: 'Huttenlocher, P. R.',
    year: '1979',
    title: 'Synaptic density in human frontal cortex—developmental changes and effects of aging',
    source: 'Brain Research, 163(2), 195–205',
    doi: '10.1016/0006-8993(79)90147-9',
    doiUrl: 'https://doi.org/10.1016/0006-8993(79)90147-9',
    type: 'Developmental Neuroanatomy'
  },
  {
    citationKey: 'chechik1998synaptic',
    authors: 'Chechik, G., Meilijson, I., & Ruppin, E.',
    year: '1998',
    title: 'Synaptic pruning in development: a computational account',
    source: 'Neural Computation, 10(7), 1759–1777',
    doi: '10.1162/089976698300017124',
    doiUrl: 'https://doi.org/10.1162/089976698300017124',
    type: 'Computational Modeling'
  },
  {
    citationKey: 'hebb1949organization',
    authors: 'Hebb, D. O.',
    year: '1949',
    title: 'The Organization of Behavior: A Neuropsychological Theory',
    source: 'John Wiley & Sons, New York',
    type: 'Foundational Treatise'
  },
  {
    citationKey: 'shatz1992developing',
    authors: 'Shatz, C. J.',
    year: '1992',
    title: 'The Developing Brain',
    source: 'Scientific American, 267(3), 60–67',
    doi: '10.1038/scientificamerican0992-60',
    doiUrl: 'https://doi.org/10.1038/scientificamerican0992-60',
    type: 'Neurodevelopmental Perspective'
  },
  {
    citationKey: 'vaccaro2024when',
    authors: 'Vaccaro, M., Blotnicky-Gallant, P., Hong, S. R., & Malone, T. W.',
    year: '2024',
    title: 'When combinations of humans and AI are more capable than either alone: A meta-analysis',
    source: 'Nature Human Behaviour, 8, 2140–2151',
    doi: '10.1038/s41562-024-02024-3',
    doiUrl: 'https://doi.org/10.1038/s41562-024-02024-3',
    type: 'Empirical Meta-Analysis'
  },
  {
    citationKey: 'clark1998extended',
    authors: 'Clark, A., & Chalmers, D.',
    year: '1998',
    title: 'The extended mind',
    source: 'Analysis, 58(1), 7–19',
    doi: '10.1093/analys/58.1.7',
    doiUrl: 'https://doi.org/10.1093/analys/58.1.7',
    type: 'Cognitive Philosophy'
  },
  {
    citationKey: 'wiener1948cybernetics',
    authors: 'Wiener, N.',
    year: '1948',
    title: 'Cybernetics: Or Control and Communication in the Animal and the Machine',
    source: 'MIT Press, Cambridge',
    type: 'Cybernetics Linchpin'
  },
  {
    citationKey: 'licklider1960man',
    authors: 'Licklider, J. C. R.',
    year: '1960',
    title: 'Man-computer symbiosis',
    source: 'IRE Transactions on Human Factors in Electronics, (1), 4–11',
    doi: '10.1109/THFE2.1960.4503259',
    doiUrl: 'https://doi.org/10.1109/THFE2.1960.4503259',
    type: 'Historical Seminal Paper'
  },
  {
    citationKey: 'sperry1968hemisphere',
    authors: 'Sperry, R. W.',
    year: '1968',
    title: 'Hemisphere deconnection and unity in conscious awareness',
    source: 'American Psychologist, 23(10), 723–733',
    doi: '10.1037/h0026839',
    doiUrl: 'https://doi.org/10.1037/h0026839',
    type: 'Split-Brain Neurobiology'
  },
  {
    citationKey: 'gazzaniga2000cerebral',
    authors: 'Gazzaniga, M. S.',
    year: '2000',
    title: 'Cerebral specialization and interhemispheric communication: Does the corpus callosum enable the human condition?',
    source: 'Brain, 123(7), 1293–1326',
    doi: '10.1093/brain/123.7.1293',
    doiUrl: 'https://doi.org/10.1093/brain/123.7.1293',
    type: 'Callosal Neuroanatomy'
  }
];

export const BIBTEX_CITATION = `@misc{suhaimi2026biosilicon,
  title        = {Bio-Silicon Synaptism: An Ontological Framework for Human-AI Co-Evolution},
  author       = {Suhaimi, Faiz bin},
  year         = {2026},
  month        = {December},
  doi          = {10.5281/zenodo.25536954},
  howpublished = {Zenodo Open Science Repository},
  note         = {Standard Identifier: REF: 26270x2048rsa1988-H},
  orcid        = {0009-0007-9023-5370},
  url          = {https://doi.org/10.5281/zenodo.25536954}
}`;

export const RIS_CITATION = `TY  - GEN
TI  - Bio-Silicon Synaptism: An Ontological Framework for Human-AI Co-Evolution
AU  - Suhaimi, Faiz bin
PY  - 2026
DO  - 10.5281/zenodo.25536954
UR  - https://doi.org/10.5281/zenodo.25536954
M1  - REF: 26270x2048rsa1988-H
PB  - Zenodo Open Science Repository
ER  - `;
