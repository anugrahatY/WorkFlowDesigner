import type { NodeProps } from 'reactflow';
import type { TaskNodeData } from '../types/workflow';
import { NodeShell } from './NodeShell';

export function TaskNode({ data }: NodeProps<TaskNodeData>) {
  return (
    <NodeShell title="Task" subtitle={data.title} color="#1e70c9">
      <div>Assignee: {data.assignee || 'Unassigned'}</div>
      <div>Due: {data.dueDate || 'Not set'}</div>
    </NodeShell>
  );
}
