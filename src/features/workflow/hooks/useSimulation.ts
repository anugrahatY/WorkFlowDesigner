import { useState } from 'react';
import { postSimulate } from '../api/workflowApi';
import { useWorkflowStore } from '../store/workflowStore';
import { validateWorkflowGraph } from '../utils/graphValidation';
import { serializeWorkflow } from '../utils/serialization';

export function useSimulation() {
  const [isRunning, setIsRunning] = useState(false);
  const nodes = useWorkflowStore((state) => state.nodes);
  const edges = useWorkflowStore((state) => state.edges);
  const setSimulationSteps = useWorkflowStore((state) => state.setSimulationSteps);
  const setValidationErrors = useWorkflowStore((state) => state.setValidationErrors);

  const runSimulation = async (): Promise<void> => {
    const graph = { nodes, edges };
    const validation = validateWorkflowGraph(graph);

    if (!validation.valid) {
      setValidationErrors(validation.errors);
      setSimulationSteps([]);
      return;
    }

    setValidationErrors([]);
    setIsRunning(true);

    try {
      const payload = serializeWorkflow(graph);
      const result = await postSimulate(payload);
      setSimulationSteps(result.steps);
    } finally {
      setIsRunning(false);
    }
  };

  return {
    isRunning,
    runSimulation,
  };
}
