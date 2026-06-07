import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Layout from '../components/Layout';
import ServiceCard from '../components/ServiceCard';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', status: '', type: '', team: '' });
  const [teams, setTeams] = useState([]);
  const [, setError] = useState('');

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (filters.search) params.append('search', filters.search);
        if (filters.status) params.append('status', filters.status);
        if (filters.type) params.append('type', filters.type);
        if (filters.team) params.append('team', filters.team);

        const [servicesRes, teamsRes] = await Promise.all([
          api.get(`/services?${params}`),
          api.get('/services/teams').catch(() => ({ data: { data: [] } }))
        ]);
        setServices(servicesRes.data.data || []);
        setTeams(teamsRes.data.data || []);
      } catch (err) {
        setError('Failed to load services');
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <Layout>
      <div className="page-header">
        <h1>Service Catalog</h1>
        <Link to="/services/new" className="btn btn-primary">+ New Service</Link>
      </div>

      <div className="filters-bar">
        <input
          type="text"
          className="form-input search-input"
          placeholder="Search services..."
          value={filters.search}
          onChange={(e) => handleFilterChange('search', e.target.value)}
        />
        <select
          className="form-input filter-select"
          value={filters.status}
          onChange={(e) => handleFilterChange('status', e.target.value)}
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="in-development">In Development</option>
          <option value="maintenance">Maintenance</option>
          <option value="deprecated">Deprecated</option>
        </select>
        <select
          className="form-input filter-select"
          value={filters.type}
          onChange={(e) => handleFilterChange('type', e.target.value)}
        >
          <option value="">All Types</option>
          <option value="frontend">Frontend</option>
          <option value="backend">Backend</option>
          <option value="database">Database</option>
          <option value="api">API</option>
          <option value="microservice">Microservice</option>
          <option value="library">Library</option>
          <option value="infrastructure">Infrastructure</option>
        </select>
        <select
          className="form-input filter-select"
          value={filters.team}
          onChange={(e) => handleFilterChange('team', e.target.value)}
        >
          <option value="">All Teams</option>
          {teams.map((team) => (
            <option key={team} value={team}>{team}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="loading">Loading services...</div>
      ) : services.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">⚙</div>
          <h3>No services found</h3>
          <p>Try adjusting your filters or create a new service.</p>
          <Link to="/services/new" className="btn btn-primary">Create Service</Link>
        </div>
      ) : (
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </Layout>
  );
}
