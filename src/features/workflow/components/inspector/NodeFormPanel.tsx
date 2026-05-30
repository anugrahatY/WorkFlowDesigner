import { useNodeEditor } from '../../hooks/useNodeEditor';
import { useWorkflowStore } from '../../store/workflowStore';
import { StartNodeForm } from './forms/StartNodeForm';
import { TaskNodeForm } from './forms/TaskNodeForm';
import { ApprovalNodeForm } from './forms/ApprovalNodeForm';
import { AutomatedNodeForm } from './forms/AutomatedNodeForm';
import { EndNodeForm } from './forms/EndNodeForm';

export function NodeFormPanel() {
  const automations = useWorkflowStore((state) => state.automations);
  const { selectedNode, updateNodeData } = useNodeEditor();

  if (!selectedNode) {
    return (
      <aside className="panel inspector">
        <h3>Node Config</h3>
        <p className="hint">Select a node to edit fields.</p>
      </aside>
    );
  }

  const onChange = (patch: Record<string, unknown>) => {
    updateNodeData(selectedNode.id, patch);
  };

  return (
    <aside className="panel inspector">
      <h3>Node Config</h3>
      <p className="hint">Node: {selectedNode.id}</p>

      {selectedNode.data.type === 'start' ? (
        <StartNodeForm value={selectedNode.data} onChange={onChange} />
      ) : null}

      {selectedNode.data.type === 'task' ? (
        <TaskNodeForm value={selectedNode.data} onChange={onChange} />
      ) : null}

      {selectedNode.data.type === 'approval' ? (
        <ApprovalNodeForm value={selectedNode.data} onChange={onChange} />
      ) : null}

      {selectedNode.data.type === 'automated' ? (
        <AutomatedNodeForm value={selectedNode.data} automations={automations} onChange={onChange} />
      ) : null}

      {selectedNode.data.type === 'end' ? (
        <EndNodeForm value={selectedNode.data} onChange={onChange} />
      ) : null}
    </aside>
  );
}
