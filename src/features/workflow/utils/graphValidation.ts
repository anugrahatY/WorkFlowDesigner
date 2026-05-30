import { hasCycle } from './cycleDetection';
import type { ValidationResult, WorkflowGraph } from '../types/workflow';

export function validateWorkflowGraph(graph: WorkflowGraph): ValidationResult {
  const errors: string[] = [];
  const { nodes, edges } = graph;

  if (nodes.length === 0) {
    return { valid: false, errors: ['Add at least one node to begin.'] };
  }

  const startNodes = nodes.filter((node) => node.data.type === 'start');
  const endNodes = nodes.filter((node) => node.data.type === 'end');

  if (startNodes.length !== 1) {
    errors.push('Workflow must contain exactly one Start node.');
  }

  if (endNodes.length < 1) {
    errors.push('Workflow must contain at least one End node.');
  }

  if (startNodes.length === 1) {
    const start = startNodes[0];
    const hasIncoming = edges.some((edge) => edge.target === start.id);
    const hasOutgoing = edges.some((edge) => edge.source === start.id);

    if (hasIncoming) {
      errors.push('Start node cannot have incoming connections.');
    }

    if (!hasOutgoing) {
      errors.push('Start node must connect to at least one next step.');
    }
  }

  endNodes.forEach((endNode) => {
    if (edges.some((edge) => edge.source === endNode.id)) {
      errors.push('End nodes cannot have outgoing connections.');
    }
  });

  const nodeIds = new Set(nodes.map((node) => node.id));
  edges.forEach((edge) => {
    if (!nodeIds.has(edge.source) || !nodeIds.has(edge.target)) {
      errors.push('Found an edge linked to a missing node.');
    }
  });

  const connectedNodeIds = new Set<string>();
  edges.forEach((edge) => {
    connectedNodeIds.add(edge.source);
    connectedNodeIds.add(edge.target);
  });

  nodes.forEach((node) => {
    if (nodes.length > 1 && !connectedNodeIds.has(node.id)) {
      errors.push(`Node ${node.id} is isolated.`);
    }
  });

  if (hasCycle(nodes, edges)) {
    errors.push('Workflow graph contains a cycle.');
  }

  return { valid: errors.length === 0, errors };
}
