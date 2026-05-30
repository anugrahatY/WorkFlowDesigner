import { useWorkflowStore } from '../../store/workflowStore';

export function CanvasToolbar() {
  const selectedNodeId = useWorkflowStore((state) => state.selectedNodeId);
  const removeNode = useWorkflowStore((state) => state.removeNode);

  return (
    <div className="toolbar">
      <button
        type="button"
        disabled={!selectedNodeId}
        onClick={() => {
          if (selectedNodeId) {
            removeNode(selectedNodeId);
          }
        }}
      >
        Delete Selected Node
      </button>
    </div>
  );
}
