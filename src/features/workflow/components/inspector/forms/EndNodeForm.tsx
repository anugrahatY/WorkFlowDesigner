import type { EndNodeData } from '../../../types/workflow';

interface EndNodeFormProps {
  value: EndNodeData;
  onChange: (patch: Partial<EndNodeData>) => void;
}

export function EndNodeForm({ value, onChange }: EndNodeFormProps) {
  return (
    <div className="form-grid">
      <label>
        End Message
        <input
          value={value.endMessage}
          onChange={(event) => onChange({ endMessage: event.target.value })}
          placeholder="Workflow completed"
        />
      </label>
      <label className="checkbox-row">
        <input
          checked={value.summaryFlag}
          onChange={(event) => onChange({ summaryFlag: event.target.checked })}
          type="checkbox"
        />
        Summary Flag
      </label>
    </div>
  );
}
