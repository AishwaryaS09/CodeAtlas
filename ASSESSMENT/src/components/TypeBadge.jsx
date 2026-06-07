export default function TypeBadge({ type }) {
  const colors = {
    'frontend': '#3b82f6',
    'backend': '#10b981',
    'database': '#8b5cf6',
    'api': '#f59e0b',
    'microservice': '#ec4899',
    'library': '#06b6d4',
    'infrastructure': '#64748b'
  };

  return (
    <span
      className="type-badge"
      style={{
        backgroundColor: `${colors[type] || '#6b7280'}15`,
        color: colors[type] || '#6b7280',
        border: `1px solid ${colors[type] || '#6b7280'}30`
      }}
    >
      {type}
    </span>
  );
}
