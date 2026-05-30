import type { TaskNodeData } from '../../../types/workflow';
import { KeyValueList } from './common';

interface TaskNodeFormProps {
  value: TaskNodeData;
  onChange: (patch: Partial<TaskNodeData>) => void;
}

export function TaskNodeForm({ value, onChange }: TaskNodeFormProps) {
  return (
    <div className="form-grid">
      <label>
        Title *
        <input
          value={value.title}
          onChange={(event) => onChange({ title: event.target.value })}
          placeholder="Collect documents"
        />
      </label>
      <label>
        Description
        <textarea
          value={value.description}
          onChange={(event) => onChange({ description: event.target.value })}
          placeholder="Task instructions"
          rows={3}
        />
      </label>
      <label>
        Assignee
        <input
          value={value.assignee}
          onChange={(event) => onChange({ assignee: event.target.value })}
          placeholder="HR Executive"
        />
      </label>
      <label>
        Due Date
        <input
          value={value.dueDate}
          onChange={(event) => onChange({ dueDate: event.target.value })}
          type="date"
        />
      </label>
      <KeyValueList
        label="Custom Fields"
        values={value.customFields}
        onChange={(customFields) => {
          onChange({ customFields });
        }}
      />
    </div>
  );
}
