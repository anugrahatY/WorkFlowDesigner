import { useMemo } from 'react';
import { useWorkflowStore } from '../store/workflowStore';

export function useNodeEditor() {
  const nodes = useWorkflowStore((state) => state.nodes);
  const selectedNodeId = useWorkflowStore((state) => state.selectedNodeId);
  const updateNodeData = useWorkflowStore((state) => state.updateNodeData);

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedNodeId) ?? null,
    [nodes, selectedNodeId],
  );

  return {
    selectedNode,
    updateNodeData,
  };
}
