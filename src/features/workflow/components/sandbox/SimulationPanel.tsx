import { useWorkflowStore } from '../../store/workflowStore';
import { useSimulation } from '../../hooks/useSimulation';
import { ExecutionTimeline } from './ExecutionTimeline';

export function SimulationPanel() {
  const steps = useWorkflowStore((state) => state.simulationSteps);
  const errors = useWorkflowStore((state) => state.validationErrors);
  const clearSimulation = useWorkflowStore((state) => state.clearSimulation);
  const { isRunning, runSimulation } = useSimulation();

  return (
    <section className="panel simulation">
      <div className="row between">
        <h3>Workflow Sandbox</h3>
        <div className="row">
          <button type="button" onClick={runSimulation} disabled={isRunning}>
            {isRunning ? 'Running...' : 'Run Simulation'}
          </button>
          <button type="button" onClick={clearSimulation}>
            Clear
          </button>
        </div>
      </div>

      {errors.length > 0 ? (
        <ul className="error-list">
          {errors.map((error, index) => (
            <li key={`${error}-${index}`}>{error}</li>
          ))}
        </ul>
      ) : null}

      <ExecutionTimeline steps={steps} />
    </section>
  );
}
