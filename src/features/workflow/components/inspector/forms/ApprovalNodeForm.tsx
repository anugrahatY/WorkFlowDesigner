import type { ApprovalNodeData } from '../../../types/workflow';

interface ApprovalNodeFormProps {
  value: ApprovalNodeData;
  onChange: (patch: Partial<ApprovalNodeData>) => void;
}

export function ApprovalNodeForm({ value, onChange }: ApprovalNodeFormProps) {
  return (
    <div className="form-grid">
      <label>
        Title
        <input
          value={value.title}
          onChange={(event) => onChange({ title: event.target.value })}
        />
      </label>
      <label>
        Approver Role
        <input
          value={value.approverRole}
          onChange={(event) => onChange({ approverRole: event.target.value })}
          placeholder="Manager"
        />
      </label>
      <label>
        Auto-approve Threshold
        <input
          value={value.autoApproveThreshold}
          onChange={(event) =>
            onChange({ autoApproveThreshold: Number(event.target.value || 0) })
          }
          type="number"
          min={0}
        />
      </label>
    </div>
  );
}
