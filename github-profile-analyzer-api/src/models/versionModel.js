const pool = require('../../config/db');

const versionModel = {
  async createTable() {
    await pool.query(`CREATE TABLE IF NOT EXISTS version_history (
      id INT AUTO_INCREMENT PRIMARY KEY,
      service_id INT NOT NULL,
      previous_version VARCHAR(50),
      new_version VARCHAR(50) NOT NULL,
      change_summary TEXT,
      updated_by INT,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE,
      FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
    )`);
  },

  async create({ service_id, previous_version, new_version, change_summary, updated_by }) {
    const [result] = await pool.query(
      'INSERT INTO version_history (service_id, previous_version, new_version, change_summary, updated_by) VALUES (?, ?, ?, ?, ?)',
      [service_id, previous_version || null, new_version, change_summary || null, updated_by || null]
    );
    return result.insertId;
  },

  async findByServiceId(serviceId) {
    const [rows] = await pool.query(
      `SELECT v.*, u.name as updated_by_name
       FROM version_history v
       LEFT JOIN users u ON v.updated_by = u.id
       WHERE v.service_id = ?
       ORDER BY v.updated_at DESC`,
      [serviceId]
    );
    return rows;
  },

  async findRecent(limit = 10) {
    const [rows] = await pool.query(
      `SELECT v.*, s.name as service_name, u.name as updated_by_name
       FROM version_history v
       JOIN services s ON v.service_id = s.id
       LEFT JOIN users u ON v.updated_by = u.id
       ORDER BY v.updated_at DESC
       LIMIT ?`,
      [limit]
    );
    return rows;
  }
};

module.exports = versionModel;
