import type { SimulationStep } from '../../types/api';

interface ExecutionTimelineProps {
  steps: SimulationStep[];
}

export function ExecutionTimeline({ steps }: ExecutionTimelineProps) {
  if (steps.length === 0) {
    return <p className="hint">No simulation output yet.</p>;
  }

  return (
    <ol className="timeline">
      {steps.map((step, index) => (
        <li key={`${step.nodeId}-${index}`} className={`status-${step.status}`}>
          <span className="badge">{step.nodeType.toUpperCase()}</span>
          <span>{step.message}</span>
        </li>
      ))}
    </ol>
  );
}
