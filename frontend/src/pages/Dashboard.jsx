import { useState, useEffect } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [services, setServices] = useState([]);
  const [, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, servicesRes] = await Promise.all([
          api.get('/services/stats'),
          api.get('/services')
        ]);
        setStats(statsRes.data.data);
        setServices(servicesRes.data.data || []);
      } catch (err) {
        setError('Failed to load dashboard data');
      }
    };
    fetchData();
  }, []);

  const statCards = stats ? [
    { label: 'Total Services', value: stats.total, color: '#3b82f6' },
    { label: 'Active', value: stats.active || 0, color: '#22c55e' },
    { label: 'In Development', value: stats.in_development || 0, color: '#8b5cf6' },
    { label: 'Maintenance', value: stats.maintenance || 0, color: '#f97316' },
    { label: 'Deprecated', value: stats.deprecated || 0, color: '#ef4444' },
    { label: 'API Endpoints', value: stats.total_endpoints || 0, color: '#06b6d4' }
  ] : [];

  const recentUpdates = stats?.recent_updates || [];

  return (
    <Layout>
      <div className="page-header">
        <h1>Dashboard</h1>
        <Link to="/services/new" className="btn btn-primary">+ New Service</Link>
      </div>

      <div className="stats-grid">
        {statCards.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="stat-card-icon" style={{ backgroundColor: `${stat.color}15` }}>
              <span style={{ color: stat.color }}>◉</span>
            </div>
            <div className="stat-card-info">
              <span className="stat-card-value">{stat.value}</span>
              <span className="stat-card-label">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h2>Recent Services</h2>
            <Link to="/services" className="btn-link">View All</Link>
          </div>
          <div className="card-body">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Version</th>
                </tr>
              </thead>
              <tbody>
                {services.slice(0, 5).map((s) => (
                  <tr key={s.id}>
                    <td><Link to={`/services/${s.id}`} className="table-link">{s.name}</Link></td>
                    <td><span className="type-badge-sm">{s.type}</span></td>
                    <td><span className={`status-text ${s.status}`}>{s.status}</span></td>
                    <td>v{s.version}</td>
                  </tr>
                ))}
                {services.length === 0 && (
                  <tr><td colSpan={4} className="empty-table">No services yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Recent Updates</h2>
          </div>
          <div className="card-body">
            {recentUpdates.length === 0 ? (
              <p className="empty-text">No recent updates</p>
            ) : (
              <div className="updates-list">
                {recentUpdates.map((u) => (
                  <div key={u.id} className="update-item">
                    <div className="update-version">
                      v{u.previous_version || '—'} → v{u.new_version}
                    </div>
                    <div className="update-service">{u.service_name}</div>
                    <div className="update-summary">{u.change_summary}</div>
                    <div className="update-meta">
                      {u.updated_by_name} &middot; {new Date(u.updated_at).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
