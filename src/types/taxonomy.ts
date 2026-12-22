export type SubstrateModality = 'carbon' | 'silicon' | 'coupled';

export interface Table1Row {
  id: string;
  attribute: string;
  carbonModality: string;
  siliconModality: string;
  coupledModality: string;
  category: 'physical' | 'energetic' | 'temporal' | 'operational' | 'functional' | 'vulnerability';
  carbonMetrics: {
    label: string;
    value: string;
    unit?: string;
    formalism?: string;
    notes: string;
  };
  siliconMetrics: {
    label: string;
    value: string;
    unit?: string;
    formalism?: string;
    notes: string;
  };
  coupledSynthesis: {
    mechanism: string;
    implication: string;
    paperQuote?: string;
  };
}

export interface PlasticityPrinciple {
  id: string;
  title: string;
  year: string;
  investigators: string[];
  canonicalCitation: string;
  doi?: string;
  formalism: string;
  biophysicalMechanism: string;
  siliconAnalogy: string;
  keyAxiom: string;
}

export interface BioSiliconTenet {
  number: number;
  romanNumeral: string;
  title: string;
  biologicalAnalogy: string;
  cyberneticOperationalization: string;
  failureMode: string;
  mitigationProtocol: string;
  empiricalCaveat?: string;
}

export interface CorpusCallosumNode {
  id: 'evaluative' | 'conduit' | 'generative';
  title: string;
  substrate: 'Carbon (Human)' | 'Interface / Protocol' | 'Silicon (Accelerator)';
  roles: string[];
  latencyBandwidth: string;
  thermodynamicCost: string;
  failureMode: string;
}
