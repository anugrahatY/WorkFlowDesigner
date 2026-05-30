import { Handle, Position } from 'reactflow';
import type { ReactNode } from 'react';

interface NodeShellProps {
  title: string;
  subtitle?: string;
  color: string;
  hideTarget?: boolean;
  hideSource?: boolean;
  children?: ReactNode;
}

export function NodeShell({
  title,
  subtitle,
  color,
  hideTarget,
  hideSource,
  children,
}: NodeShellProps) {
  return (
    <div
      style={{
        border: `2px solid ${color}`,
        borderRadius: 10,
        background: '#ffffff',
        minWidth: 180,
        boxShadow: '0 6px 18px rgba(0, 0, 0, 0.08)',
      }}
    >
      {!hideTarget ? <Handle type="target" position={Position.Top} /> : null}
      <div style={{ padding: '10px 12px', borderBottom: '1px solid #e7e7e7' }}>
        <div style={{ fontWeight: 700, color }}>{title}</div>
        {subtitle ? <div style={{ fontSize: 12, color: '#5f5f5f' }}>{subtitle}</div> : null}
      </div>
      {children ? <div style={{ padding: '8px 12px', fontSize: 12 }}>{children}</div> : null}
      {!hideSource ? <Handle type="source" position={Position.Bottom} /> : null}
    </div>
  );
}
