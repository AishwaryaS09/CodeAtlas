import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Layout from '../components/Layout';

export default function EditService() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', description: '', type: 'backend', team: '',
    status: 'active', version: '1.0.0', repository_url: '',
    documentation_url: '', environment: 'development',
    tech_stack: '', dependencies: '', api_endpoints: '', change_summary: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await api.get(`/services/${id}`);
        const s = res.data.data;
        setForm({
          name: s.name || '',
          description: s.description || '',
          type: s.type || 'backend',
          team: s.team || '',
          status: s.status || 'active',
          version: s.version || '1.0.0',
          repository_url: s.repository_url || '',
          documentation_url: s.documentation_url || '',
          environment: s.environment || 'development',
          tech_stack: (s.tech_stack || []).join(', '),
          dependencies: (s.dependencies || []).map(d => d.depends_on_service_id).join(', '),
          api_endpoints: (s.api_endpoints || []).map(ep => `${ep.method}, ${ep.path}, ${ep.description || ''}, ${ep.auth_required}`).join('\n'),
          change_summary: ''
        });
      } catch (err) {
        setError('Failed to load service');
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const techStack = form.tech_stack ? form.tech_stack.split(',').map(t => t.trim()).filter(Boolean) : [];
    const depIds = form.dependencies ? form.dependencies.split(',').map(t => parseInt(t.trim())).filter(n => !isNaN(n)) : [];

    const endpoints = form.api_endpoints ? form.api_endpoints.split('\n').filter(l => l.trim()).map(l => {
      const parts = l.split(',').map(p => p.trim());
      return { method: parts[0] || 'GET', path: parts[1] || '/', description: parts[2] || '', auth_required: parts[3] === 'true' };
    }) : [];

    try {
      await api.put(`/services/${id}`, {
        name: form.name,
        description: form.description,
        type: form.type,
        team: form.team,
        status: form.status,
        version: form.version,
        repository_url: form.repository_url,
        documentation_url: form.documentation_url,
        environment: form.environment,
        tech_stack: techStack,
        dependencies: depIds,
        api_endpoints: endpoints,
        change_summary: form.change_summary
      });
      navigate(`/services/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update service');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Layout><div className="loading">Loading...</div></Layout>;

  return (
    <Layout>
      <div className="page-header">
        <h1>Edit Service</h1>
      </div>

      <div className="form-card">
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Service Name *</label>
              <input name="name" className="form-input" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Type *</label>
              <select name="type" className="form-input" value={form.type} onChange={handleChange} required>
                <option value="frontend">Frontend</option>
                <option value="backend">Backend</option>
                <option value="database">Database</option>
                <option value="api">API</option>
                <option value="microservice">Microservice</option>
                <option value="library">Library</option>
                <option value="infrastructure">Infrastructure</option>
              </select>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select name="status" className="form-input" value={form.status} onChange={handleChange}>
                <option value="active">Active</option>
                <option value="in-development">In Development</option>
                <option value="maintenance">Maintenance</option>
                <option value="deprecated">Deprecated</option>
              </select>
            </div>
            <div className="form-group">
              <label>Version</label>
              <input name="version" className="form-input" value={form.version} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Team</label>
              <input name="team" className="form-input" value={form.team} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Environment</label>
              <select name="environment" className="form-input" value={form.environment} onChange={handleChange}>
                <option value="development">Development</option>
                <option value="staging">Staging</option>
                <option value="production">Production</option>
              </select>
            </div>
            <div className="form-group form-group-full">
              <label>Description</label>
              <textarea name="description" className="form-input form-textarea" value={form.description} onChange={handleChange} rows={3} />
            </div>
            <div className="form-group">
              <label>Repository URL</label>
              <input name="repository_url" className="form-input" value={form.repository_url} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Documentation URL</label>
              <input name="documentation_url" className="form-input" value={form.documentation_url} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Tech Stack (comma-separated)</label>
              <input name="tech_stack" className="form-input" value={form.tech_stack} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Dependency IDs (comma-separated)</label>
              <input name="dependencies" className="form-input" value={form.dependencies} onChange={handleChange} />
            </div>
            <div className="form-group form-group-full">
              <label>API Endpoints</label>
              <textarea name="api_endpoints" className="form-input form-textarea" value={form.api_endpoints} onChange={handleChange} rows={3} />
            </div>
            <div className="form-group form-group-full">
              <label>Change Summary (for version history)</label>
              <textarea name="change_summary" className="form-input form-textarea" value={form.change_summary} onChange={handleChange} rows={2} placeholder="Describe what changed in this update" />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={() => navigate(`/services/${id}`)}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
