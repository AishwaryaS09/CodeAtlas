import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import Layout from '../components/Layout';
import StatusBadge from '../components/StatusBadge';
import TypeBadge from '../components/TypeBadge';
import { useAuth } from '../context/AuthContext';

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchService = async () => {
    try {
      const res = await api.get(`/services/${id}`);
      setService(res.data.data);
    } catch (err) {
      setError('Service not found');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchService(); }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    try {
      await api.delete(`/services/${id}`);
      navigate('/services');
    } catch (err) {
      setError('Failed to delete service');
    }
  };

  if (loading) return <Layout><div className="loading">Loading...</div></Layout>;
  if (error) return <Layout><div className="empty-state"><h3>{error}</h3></div></Layout>;
  if (!service) return null;

  const canEdit = user?.role === 'admin' || (user?.role === 'developer' && service.owner_id === user.id);
  const canDelete = user?.role === 'admin';

  return (
    <Layout>
      <div className="detail-header">
        <button className="btn btn-outline btn-sm" onClick={() => navigate('/services')}>← Back</button>
        <div className="detail-actions">
          {canEdit && (
            <Link to={`/services/${id}/edit`} className="btn btn-primary btn-sm">Edit Service</Link>
          )}
          {canDelete && (
            <button className="btn btn-danger btn-sm" onClick={handleDelete}>Delete</button>
          )}
        </div>
      </div>

      <div className="detail-card">
        <div className="detail-card-top">
          <div>
            <h1 className="detail-title">{service.name}</h1>
            <div className="detail-badges">
              <StatusBadge status={service.status} size="lg" />
              <TypeBadge type={service.type} />
              <span className="detail-env">{service.environment}</span>
              <span className="detail-version">v{service.version}</span>
            </div>
          </div>
        </div>

        <div className="detail-body">
          <div className="detail-section">
            <h3>Description</h3>
            <p>{service.description || 'No description provided.'}</p>
          </div>

          <div className="detail-grid">
            <div className="detail-section">
              <h3>Owner & Team</h3>
              <p><strong>Owner:</strong> {service.owner_name || 'Unassigned'}</p>
              <p><strong>Team:</strong> {service.team || 'Unassigned'}</p>
            </div>
            <div className="detail-section">
              <h3>Links</h3>
              {service.repository_url ? (
                <p><a href={service.repository_url} target="_blank" rel="noopener noreferrer">Repository →</a></p>
              ) : <p>No repository link</p>}
              {service.documentation_url ? (
                <p><a href={service.documentation_url} target="_blank" rel="noopener noreferrer">Documentation →</a></p>
              ) : <p>No documentation link</p>}
            </div>
          </div>

          {service.tech_stack?.length > 0 && (
            <div className="detail-section">
              <h3>Tech Stack</h3>
              <div className="tech-stack-list">
                {service.tech_stack.map((tech, i) => (
                  <span key={i} className="tech-tag tech-tag-lg">{tech}</span>
                ))}
              </div>
            </div>
          )}

          <div className="detail-section">
            <h3>API Endpoints ({service.api_endpoints?.length || 0})</h3>
            {service.api_endpoints?.length > 0 ? (
              <table className="table">
                <thead>
                  <tr>
                    <th>Method</th>
                    <th>Path</th>
                    <th>Description</th>
                    <th>Auth</th>
                  </tr>
                </thead>
                <tbody>
                  {service.api_endpoints.map((ep) => (
                    <tr key={ep.id}>
                      <td><span className={`method-badge method-${ep.method.toLowerCase()}`}>{ep.method}</span></td>
                      <td className="mono">{ep.path}</td>
                      <td>{ep.description}</td>
                      <td>{ep.auth_required ? '🔒' : '🔓'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="empty-text">No API endpoints defined.</p>
            )}
          </div>

          <div className="detail-section">
            <h3>Dependencies ({service.dependencies?.length || 0})</h3>
            {service.dependencies?.length > 0 ? (
              <div className="dependencies-list">
                {service.dependencies.map((dep) => (
                  <Link key={dep.id} to={`/services/${dep.depends_on_service_id}`} className="dependency-item">
                    <span className="dependency-arrow">→</span>
                    <span className="dependency-name">{dep.depends_on_name}</span>
                    <TypeBadge type={dep.depends_on_type} />
                  </Link>
                ))}
              </div>
            ) : (
              <p className="empty-text">No dependencies.</p>
            )}
          </div>

          {service.dependents?.length > 0 && (
            <div className="detail-section">
              <h3>Dependents ({service.dependents.length})</h3>
              <div className="dependencies-list">
                {service.dependents.map((dep) => (
                  <Link key={dep.id} to={`/services/${dep.service_id}`} className="dependency-item">
                    <span className="dependency-arrow">←</span>
                    <span className="dependency-name">{dep.service_name}</span>
                    <TypeBadge type={dep.service_type} />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="detail-section">
            <h3>Version History ({service.version_history?.length || 0})</h3>
            {service.version_history?.length > 0 ? (
              <div className="version-timeline">
                {service.version_history.map((v) => (
                  <div key={v.id} className="version-item">
                    <div className="version-dot" />
                    <div className="version-content">
                      <div className="version-change">
                        {v.previous_version && <span>v{v.previous_version} → </span>}
                        <strong>v{v.new_version}</strong>
                      </div>
                      <p className="version-summary">{v.change_summary}</p>
                      <div className="version-meta">
                        {v.updated_by_name} &middot; {new Date(v.updated_at).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="empty-text">No version history.</p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
