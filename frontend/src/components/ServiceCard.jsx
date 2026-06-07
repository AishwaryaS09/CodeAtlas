import { useNavigate } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import TypeBadge from './TypeBadge';

export default function ServiceCard({ service }) {
  const navigate = useNavigate();

  return (
    <div className="service-card" onClick={() => navigate(`/services/${service.id}`)}>
      <div className="service-card-header">
        <h3 className="service-card-name">{service.name}</h3>
        <StatusBadge status={service.status} />
      </div>
      <div className="service-card-body">
        <TypeBadge type={service.type} />
        {service.team && <span className="service-card-team">{service.team}</span>}
        <span className="service-card-version">v{service.version}</span>
      </div>
      <div className="service-card-footer">
        {service.tech_stack?.slice(0, 3).map((tech, i) => (
          <span key={i} className="tech-tag">{tech}</span>
        ))}
        {service.tech_stack?.length > 3 && (
          <span className="tech-tag tech-tag-more">+{service.tech_stack.length - 3}</span>
        )}
      </div>
      <div className="service-card-meta">
        {service.owner_name && <span>Owner: {service.owner_name}</span>}
        <span>Updated: {new Date(service.updated_at).toLocaleDateString()}</span>
      </div>
    </div>
  );
}
