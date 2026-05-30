import type { NodeProps } from 'reactflow';
import type { AutomatedNodeData } from '../types/workflow';
import { NodeShell } from './NodeShell';

export function AutomatedNode({ data }: NodeProps<AutomatedNodeData>) {
  return (
    <NodeShell title="Automated" subtitle={data.title} color="#7b3fc8">
      <div>Action: {data.actionId || 'Select action'}</div>
    </NodeShell>
  );
}
