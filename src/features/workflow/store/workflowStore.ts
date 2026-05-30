import { create } from 'zustand';
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  type Connection,
  type EdgeChange,
  type NodeChange,
  type XYPosition,
} from 'reactflow';
import type { AutomationAction, SimulationStep } from '../types/api';
import type {
  ApprovalNodeData,
  AutomatedNodeData,
  EndNodeData,
  StartNodeData,
  TaskNodeData,
  WorkflowEdge,
  WorkflowNode,
  WorkflowNodeData,
  WorkflowNodeType,
} from '../types/workflow';
import { createNodeId } from '../utils/id';

interface WorkflowState {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNodeId: string | null;
  automations: AutomationAction[];
  simulationSteps: SimulationStep[];
  validationErrors: string[];
  setAutomations: (actions: AutomationAction[]) => void;
  setSimulationSteps: (steps: SimulationStep[]) => void;
  setValidationErrors: (errors: string[]) => void;
  addNode: (type: WorkflowNodeType, position: XYPosition) => void;
  updateNodeData: (nodeId: string, patch: Partial<WorkflowNodeData>) => void;
  removeNode: (nodeId: string) => void;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  setSelectedNodeId: (nodeId: string | null) => void;
  clearSimulation: () => void;
}

function getDefaultNodeData(type: WorkflowNodeType): WorkflowNodeData {
  const defaults: Record<WorkflowNodeType, WorkflowNodeData> = {
    start: {
      type: 'start',
      title: 'Start',
      metadata: [],
    } satisfies StartNodeData,
    task: {
      type: 'task',
      title: 'New Task',
      description: '',
      assignee: '',
      dueDate: '',
      customFields: [],
    } satisfies TaskNodeData,
    approval: {
      type: 'approval',
      title: 'Approval',
      approverRole: 'Manager',
      autoApproveThreshold: 0,
    } satisfies ApprovalNodeData,
    automated: {
      type: 'automated',
      title: 'Automated Step',
      actionId: '',
      actionParams: {},
    } satisfies AutomatedNodeData,
    end: {
      type: 'end',
      endMessage: 'Workflow complete',
      summaryFlag: false,
    } satisfies EndNodeData,
  };

  return defaults[type];
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  automations: [],
  simulationSteps: [],
  validationErrors: [],

  setAutomations: (actions) => {
    set({ automations: actions });
  },

  setSimulationSteps: (steps) => {
    set({ simulationSteps: steps });
  },

  setValidationErrors: (errors) => {
    set({ validationErrors: errors });
  },

  clearSimulation: () => {
    set({ simulationSteps: [], validationErrors: [] });
  },

  addNode: (type, position) => {
    const id = createNodeId(type);
    const newNode: WorkflowNode = {
      id,
      position,
      type,
      data: getDefaultNodeData(type),
    };

    set((state) => ({
      nodes: [...state.nodes, newNode],
      selectedNodeId: id,
    }));
  },

  updateNodeData: (nodeId, patch) => {
    set((state) => ({
      nodes: state.nodes.map((node) => {
        if (node.id !== nodeId) {
          return node;
        }
        return {
          ...node,
          data: {
            ...node.data,
            ...patch,
          } as WorkflowNodeData,
        };
      }),
    }));
  },

  removeNode: (nodeId) => {
    set((state) => ({
      nodes: state.nodes.filter((node) => node.id !== nodeId),
      edges: state.edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId),
      selectedNodeId: state.selectedNodeId === nodeId ? null : state.selectedNodeId,
    }));
  },

  onNodesChange: (changes) => {
    set((state) => ({
      nodes: applyNodeChanges(changes, state.nodes),
    }));
  },

  onEdgesChange: (changes) => {
    set((state) => ({
      edges: applyEdgeChanges(changes, state.edges),
    }));
  },

  onConnect: (connection) => {
    const hasStartAsTarget = get()
      .nodes.filter((node) => node.data.type === 'start')
      .some((node) => node.id === connection.target);

    if (hasStartAsTarget) {
      return;
    }

    set((state) => ({
      edges: addEdge(
        {
          ...connection,
          animated: true,
        },
        state.edges,
      ),
    }));
  },

  setSelectedNodeId: (nodeId) => {
    set({ selectedNodeId: nodeId });
  },
}));
