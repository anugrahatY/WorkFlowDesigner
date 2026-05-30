import { useCallback, useRef } from 'react';
import ReactFlow, { Background, Controls, MiniMap, ReactFlowProvider, useReactFlow } from 'reactflow';
import type { WorkflowNodeType } from '../../types/workflow';
import { useWorkflowStore } from '../../store/workflowStore';
import { useWorkflowGraph } from '../../hooks/useWorkflowGraph';
import { workflowNodeTypes } from '../../nodes/nodeTypes';
import { CanvasToolbar } from './CanvasToolbar';

function CanvasBody() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const addNode = useWorkflowStore((state) => state.addNode);
  const { screenToFlowPosition } = useReactFlow();
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, onNodeClick, onPaneClick } = useWorkflowGraph();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow') as WorkflowNodeType;
      if (!type) {
        return;
      }

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      addNode(type, position);
    },
    [addNode, screenToFlowPosition],
  );

  return (
    <div ref={wrapperRef} className="canvas-wrap" onDrop={onDrop} onDragOver={onDragOver}>
      <CanvasToolbar />
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={workflowNodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        fitView
        deleteKeyCode={['Backspace', 'Delete']}
      >
        <Background gap={16} color="#d8dde6" />
        <MiniMap />
        <Controls />
      </ReactFlow>
    </div>
  );
}

export function WorkflowCanvas() {
  return (
    <div className="panel canvas-panel">
      <h3>Workflow Canvas</h3>
      <ReactFlowProvider>
        <CanvasBody />
      </ReactFlowProvider>
    </div>
  );
}
