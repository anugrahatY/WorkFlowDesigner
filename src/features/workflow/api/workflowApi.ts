import type { AutomationAction, SimulationRequest, SimulationResponse, SimulationStep } from '../types/api';

const mockAutomations: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'create_ticket', label: 'Create Helpdesk Ticket', params: ['queue', 'priority'] },
];

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export async function getAutomations(): Promise<AutomationAction[]> {
  await delay(250);
  return mockAutomations;
}

export async function postSimulate(payload: SimulationRequest): Promise<SimulationResponse> {
  await delay(350);

  const outgoingBySource = new Map<string, string[]>();
  payload.edges.forEach((edge) => {
    const list = outgoingBySource.get(edge.source) ?? [];
    list.push(edge.target);
    outgoingBySource.set(edge.source, list);
  });

  const startNode = payload.nodes.find((node) => node.type === 'start');
  if (!startNode) {
    return {
      status: 'failed',
      steps: [
        {
          nodeId: 'n/a',
          nodeType: 'system',
          message: 'Simulation failed: no Start node found.',
          status: 'error',
        },
      ],
    };
  }

  const steps: SimulationStep[] = [];
  const visited = new Set<string>();
  const queue: string[] = [startNode.id];

  while (queue.length > 0) {
    const current = queue.shift();
    if (!current || visited.has(current)) {
      continue;
    }

    visited.add(current);
    const node = payload.nodes.find((item) => item.id === current);

    if (!node) {
      continue;
    }

    steps.push({
      nodeId: node.id,
      nodeType: node.type,
      message: `Executed ${node.type} step (${node.id}).`,
      status: 'success',
    });

    const next = outgoingBySource.get(node.id) ?? [];
    next.forEach((targetId) => {
      if (!visited.has(targetId)) {
        queue.push(targetId);
      }
    });
  }

  return {
    status: 'ok',
    steps,
  };
}
