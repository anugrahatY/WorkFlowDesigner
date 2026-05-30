export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationRequest {
  nodes: Array<{ id: string; type: string; data: unknown }>;
  edges: Array<{ id: string; source: string; target: string }>;
}

export interface SimulationStep {
  nodeId: string;
  nodeType: string;
  message: string;
  status: 'success' | 'skipped' | 'error';
}

export interface SimulationResponse {
  status: 'ok' | 'failed';
  steps: SimulationStep[];
}
