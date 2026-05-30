import type { NodeProps } from 'reactflow';
import type { EndNodeData } from '../types/workflow';
import { NodeShell } from './NodeShell';

export function EndNode({ data }: NodeProps<EndNodeData>) {
  return (
    <NodeShell title="End" subtitle={data.endMessage} color="#d13939" hideSource>
      <div>Summary: {data.summaryFlag ? 'Yes' : 'No'}</div>
    </NodeShell>
  );
}
