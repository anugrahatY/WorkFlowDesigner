import { useEffect, useState } from 'react';
import { getAutomations } from '../features/workflow/api/workflowApi';
import { WorkflowCanvas } from '../features/workflow/components/canvas/WorkflowCanvas';
import { NodeSidebar } from '../features/workflow/components/canvas/NodeSidebar';
import { NodeFormPanel } from '../features/workflow/components/inspector/NodeFormPanel';
import { SimulationPanel } from '../features/workflow/components/sandbox/SimulationPanel';
import { useWorkflowStore } from '../features/workflow/store/workflowStore';

export default function App() {
  const [loading, setLoading] = useState(true);
  const setAutomations = useWorkflowStore((state) => state.setAutomations);

  useEffect(() => {
    let active = true;

    const load = async () => {
      const actions = await getAutomations();
      if (active) {
        setAutomations(actions);
        setLoading(false);
      }
    };

    load();

    return () => {
      active = false;
    };
  }, [setAutomations]);

  if (loading) {
    return <div className="app-loading">Loading workflow designer...</div>;
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>Mini HR Workflow Designer</h1>
        <p>Design and test onboarding, leave approval, and document verification flows.</p>
      </header>

      <section className="workspace-grid">
        <NodeSidebar />
        <WorkflowCanvas />
        <NodeFormPanel />
      </section>

      <SimulationPanel />
    </main>
  );
}
