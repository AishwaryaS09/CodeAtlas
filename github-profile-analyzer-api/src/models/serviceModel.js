const pool = require('../../config/db');

const serviceModel = {
  async createTable() {
    await pool.query(`CREATE TABLE IF NOT EXISTS services (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      description TEXT,
      type ENUM('frontend', 'backend', 'database', 'api', 'microservice', 'library', 'infrastructure') NOT NULL,
      owner_id INT,
      team VARCHAR(255),
      status ENUM('active', 'deprecated', 'in-development', 'maintenance') DEFAULT 'active',
      version VARCHAR(50) DEFAULT '1.0.0',
      repository_url VARCHAR(500),
      documentation_url VARCHAR(500),
      environment ENUM('production', 'staging', 'development') DEFAULT 'development',
      tech_stack JSON,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE SET NULL
    )`);
  },

  async create(data) {
    const { name, description, type, owner_id, team, status, version, repository_url, documentation_url, environment, tech_stack } = data;
    const [result] = await pool.query(
      `INSERT INTO services (name, description, type, owner_id, team, status, version, repository_url, documentation_url, environment, tech_stack)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, description, type, owner_id || null, team || null, status || 'active', version || '1.0.0', repository_url || null, documentation_url || null, environment || 'development', tech_stack ? JSON.stringify(tech_stack) : null]
    );
    return result.insertId;
  },

  async findAll(filters = {}) {
    let sql = `SELECT s.*, u.name as owner_name
               FROM services s
               LEFT JOIN users u ON s.owner_id = u.id
               WHERE 1=1`;
    const params = [];

    if (filters.search) {
      sql += ' AND (s.name LIKE ? OR s.description LIKE ? OR s.team LIKE ?)';
      params.push(`%${filters.search}%`, `%${filters.search}%`, `%${filters.search}%`);
    }
    if (filters.status) {
      sql += ' AND s.status = ?';
      params.push(filters.status);
    }
    if (filters.type) {
      sql += ' AND s.type = ?';
      params.push(filters.type);
    }
    if (filters.team) {
      sql += ' AND s.team = ?';
      params.push(filters.team);
    }

    sql += ' ORDER BY s.updated_at DESC';

    const [rows] = await pool.query(sql, params);
    return rows.map(r => ({ ...r, tech_stack: r.tech_stack ? JSON.parse(r.tech_stack) : [] }));
  },

  async findById(id) {
    const [rows] = await pool.query(
      `SELECT s.*, u.name as owner_name
       FROM services s
       LEFT JOIN users u ON s.owner_id = u.id
       WHERE s.id = ?`,
      [id]
    );
    if (!rows[0]) return null;
    const service = rows[0];
    service.tech_stack = service.tech_stack ? JSON.parse(service.tech_stack) : [];
    return service;
  },

  async update(id, data) {
    const fields = [];
    const params = [];

    const allowedFields = ['name', 'description', 'type', 'owner_id', 'team', 'status', 'version', 'repository_url', 'documentation_url', 'environment', 'tech_stack'];
    for (const field of allowedFields) {
      if (data[field] !== undefined) {
        fields.push(`${field} = ?`);
        params.push(field === 'tech_stack' ? JSON.stringify(data[field]) : data[field]);
      }
    }

    if (fields.length === 0) return;

    params.push(id);
    await pool.query(`UPDATE services SET ${fields.join(', ')} WHERE id = ?`, params);
  },

  async delete(id) {
    await pool.query('DELETE FROM services WHERE id = ?', [id]);
  },

  async getStats() {
    const [rows] = await pool.query(`
      SELECT
        COUNT(*) as total,
        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active,
        SUM(CASE WHEN status = 'deprecated' THEN 1 ELSE 0 END) as deprecated,
        SUM(CASE WHEN status = 'in-development' THEN 1 ELSE 0 END) as in_development,
        SUM(CASE WHEN status = 'maintenance' THEN 1 ELSE 0 END) as maintenance
      FROM services
    `);
    return rows[0];
  },

  async getTeams() {
    const [rows] = await pool.query('SELECT DISTINCT team FROM services WHERE team IS NOT NULL AND team != "" ORDER BY team');
    return rows.map(r => r.team);
  }
};

module.exports = serviceModel;
