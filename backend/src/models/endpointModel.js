const pool = require('../../config/db');

const endpointModel = {
  async createTable() {
    await pool.query(`CREATE TABLE IF NOT EXISTS api_endpoints (
      id INT AUTO_INCREMENT PRIMARY KEY,
      service_id INT NOT NULL,
      method ENUM('GET', 'POST', 'PUT', 'DELETE', 'PATCH') NOT NULL,
      path VARCHAR(500) NOT NULL,
      description TEXT,
      auth_required BOOLEAN DEFAULT false,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
    )`);
  },

  async create(data) {
    const { service_id, method, path, description, auth_required } = data;
    const [result] = await pool.query(
      'INSERT INTO api_endpoints (service_id, method, path, description, auth_required) VALUES (?, ?, ?, ?, ?)',
      [service_id, method, path, description, auth_required || false]
    );
    return result.insertId;
  },

  async findByServiceId(serviceId) {
    const [rows] = await pool.query(
      'SELECT * FROM api_endpoints WHERE service_id = ? ORDER BY method, path',
      [serviceId]
    );
    return rows;
  },

  async delete(id) {
    await pool.query('DELETE FROM api_endpoints WHERE id = ?', [id]);
  },

  async removeByServiceId(serviceId) {
    await pool.query('DELETE FROM api_endpoints WHERE service_id = ?', [serviceId]);
  },

  async countAll() {
    const [rows] = await pool.query('SELECT COUNT(*) as total FROM api_endpoints');
    return rows[0].total;
  }
};

module.exports = endpointModel;
