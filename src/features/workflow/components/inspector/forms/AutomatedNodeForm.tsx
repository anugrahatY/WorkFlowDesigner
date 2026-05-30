import { useMemo } from 'react';
import type { AutomationAction } from '../../../types/api';
import type { AutomatedNodeData } from '../../../types/workflow';

interface AutomatedNodeFormProps {
  value: AutomatedNodeData;
  automations: AutomationAction[];
  onChange: (patch: Partial<AutomatedNodeData>) => void;
}

export function AutomatedNodeForm({ value, automations, onChange }: AutomatedNodeFormProps) {
  const selectedAction = useMemo(
    () => automations.find((item) => item.id === value.actionId),
    [automations, value.actionId],
  );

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
        Action
        <select
          value={value.actionId}
          onChange={(event) => {
            const actionId = event.target.value;
            const action = automations.find((item) => item.id === actionId);

            onChange({
              actionId,
              actionParams: action
                ? action.params.reduce<Record<string, string>>((acc, paramName) => {
                    acc[paramName] = value.actionParams[paramName] ?? '';
                    return acc;
                  }, {})
                : {},
            });
          }}
        >
          <option value="">Select action</option>
          {automations.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>

      {selectedAction ? (
        <div className="form-grid">
          {selectedAction.params.map((paramName) => (
            <label key={paramName}>
              {paramName}
              <input
                value={value.actionParams[paramName] ?? ''}
                onChange={(event) =>
                  onChange({
                    actionParams: {
                      ...value.actionParams,
                      [paramName]: event.target.value,
                    },
                  })
                }
                placeholder={`Enter ${paramName}`}
              />
            </label>
          ))}
        </div>
      ) : null}
    </div>
  );
}
