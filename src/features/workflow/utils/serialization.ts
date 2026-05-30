import type { SimulationRequest } from '../types/api';
import type { WorkflowGraph } from '../types/workflow';

export function serializeWorkflow(graph: WorkflowGraph): SimulationRequest {
  return {
    nodes: graph.nodes.map((node) => ({
      id: node.id,
      type: node.data.type,
      data: node.data,
    })),
    edges: graph.edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
    })),
  };
}
