import type { KeyValueField } from '../../../types/workflow';

interface KeyValueListProps {
  label: string;
  values: KeyValueField[];
  onChange: (next: KeyValueField[]) => void;
}

export function KeyValueList({ label, values, onChange }: KeyValueListProps) {
  const update = (index: number, field: 'key' | 'value', value: string) => {
    const next = values.map((item, itemIndex) =>
      itemIndex === index
        ? {
            ...item,
            [field]: value,
          }
        : item,
    );
    onChange(next);
  };

  const addField = () => {
    onChange([...values, { key: '', value: '' }]);
  };

  const removeField = (index: number) => {
    onChange(values.filter((_, itemIndex) => itemIndex !== index));
  };

  return (
    <div className="kv-list">
      <div className="row between">
        <span className="label">{label}</span>
        <button type="button" onClick={addField}>
          + Add
        </button>
      </div>
      {values.length === 0 ? <p className="hint">No fields added.</p> : null}
      {values.map((item, index) => (
        <div className="row" key={`${item.key}-${index}`}>
          <input
            value={item.key}
            onChange={(event) => update(index, 'key', event.target.value)}
            placeholder="Key"
          />
          <input
            value={item.value}
            onChange={(event) => update(index, 'value', event.target.value)}
            placeholder="Value"
          />
          <button type="button" onClick={() => removeField(index)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
