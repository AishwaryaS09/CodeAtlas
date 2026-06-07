export default function StatusBadge({ status, size = 'sm' }) {
  const colors = {
    'active': '#22c55e',
    'in-development': '#8b5cf6',
    'maintenance': '#f97316',
    'deprecated': '#ef4444'
  };

  return (
    <span
      className={`status-badge ${size}`}
      style={{
        backgroundColor: `${colors[status] || '#6b7280'}15`,
        color: colors[status] || '#6b7280',
        border: `1px solid ${colors[status] || '#6b7280'}30`
      }}
    >
      <span
        className="status-dot"
        style={{ backgroundColor: colors[status] || '#6b7280' }}
      />
      {status}
    </span>
  );
}
