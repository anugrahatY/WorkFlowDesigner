import type { StartNodeData } from '../../../types/workflow';
import { KeyValueList } from './common';

interface StartNodeFormProps {
  value: StartNodeData;
  onChange: (patch: Partial<StartNodeData>) => void;
}

export function StartNodeForm({ value, onChange }: StartNodeFormProps) {
  return (
    <div className="form-grid">
      <label>
        Start Title
        <input
          value={value.title}
          onChange={(event) => onChange({ title: event.target.value })}
          placeholder="Start title"
        />
      </label>
      <KeyValueList
        label="Metadata"
        values={value.metadata}
        onChange={(metadata) => {
          onChange({ metadata });
        }}
      />
    </div>
  );
}
