import type { NodeProps } from 'reactflow';
import type { ApprovalNodeData } from '../types/workflow';
import { NodeShell } from './NodeShell';

export function ApprovalNode({ data }: NodeProps<ApprovalNodeData>) {
  return (
    <NodeShell title="Approval" subtitle={data.title} color="#bf6a02">
      <div>Role: {data.approverRole}</div>
      <div>Threshold: {data.autoApproveThreshold}</div>
    </NodeShell>
  );
}
