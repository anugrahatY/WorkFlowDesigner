import type { NodeProps } from 'reactflow';
import type { StartNodeData } from '../types/workflow';
import { NodeShell } from './NodeShell';

export function StartNode({ data }: NodeProps<StartNodeData>) {
  return <NodeShell title="Start" subtitle={data.title} color="#1d8f43" hideTarget />;
}
