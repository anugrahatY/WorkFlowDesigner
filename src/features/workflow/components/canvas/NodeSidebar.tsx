import type { WorkflowNodeType } from '../../types/workflow';

const nodeOptions: Array<{ type: WorkflowNodeType; label: string }> = [
  { type: 'start', label: 'Start Node' },
  { type: 'task', label: 'Task Node' },
  { type: 'approval', label: 'Approval Node' },
  { type: 'automated', label: 'Automated Step Node' },
  { type: 'end', label: 'End Node' },
];

export function NodeSidebar() {
  const onDragStart = (event: React.DragEvent<HTMLDivElement>, type: WorkflowNodeType) => {
    event.dataTransfer.setData('application/reactflow', type);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="panel sidebar">
      <h3>Node Library</h3>
      <p className="hint">Drag nodes onto the canvas.</p>
      <div className="list">
        {nodeOptions.map((item) => (
          <div
            key={item.type}
            className="draggable-node"
            draggable
            onDragStart={(event) => onDragStart(event, item.type)}
          >
            {item.label}
          </div>
        ))}
      </div>
    </aside>
  );
}
