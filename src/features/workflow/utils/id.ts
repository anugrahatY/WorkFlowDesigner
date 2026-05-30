import { v4 as uuidv4 } from 'uuid';

export function createNodeId(type: string): string {
  return `${type}-${uuidv4().slice(0, 8)}`;
}

export function createEdgeId(source: string, target: string): string {
  return `edge-${source}-${target}-${uuidv4().slice(0, 6)}`;
}
