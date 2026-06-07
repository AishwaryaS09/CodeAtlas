const pool = require('../../config/db');

const dependencyModel = {
  async createTable() {
    await pool.query(`CREATE TABLE IF NOT EXISTS service_dependencies (
      id INT AUTO_INCREMENT PRIMARY KEY,
      service_id INT NOT NULL,
      depends_on_service_id INT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE,
      FOREIGN KEY (depends_on_service_id) REFERENCES services(id) ON DELETE CASCADE,
      UNIQUE KEY unique_dependency (service_id, depends_on_service_id)
    )`);
  },

  async create(serviceId, dependsOnServiceId) {
    await pool.query(
      'INSERT IGNORE INTO service_dependencies (service_id, depends_on_service_id) VALUES (?, ?)',
      [serviceId, dependsOnServiceId]
    );
  },

  async findByServiceId(serviceId) {
    const [rows] = await pool.query(
      `SELECT d.*, s.name as depends_on_name, s.type as depends_on_type
       FROM service_dependencies d
       JOIN services s ON d.depends_on_service_id = s.id
       WHERE d.service_id = ?`,
      [serviceId]
    );
    return rows;
  },

  async findDependents(serviceId) {
    const [rows] = await pool.query(
      `SELECT d.*, s.name as service_name, s.type as service_type
       FROM service_dependencies d
       JOIN services s ON d.service_id = s.id
       WHERE d.depends_on_service_id = ?`,
      [serviceId]
    );
    return rows;
  },

  async remove(serviceId, dependsOnServiceId) {
    await pool.query(
      'DELETE FROM service_dependencies WHERE service_id = ? AND depends_on_service_id = ?',
      [serviceId, dependsOnServiceId]
    );
  },

  async removeByServiceId(serviceId) {
    await pool.query('DELETE FROM service_dependencies WHERE service_id = ?', [serviceId]);
  },

  async getAllDependencies() {
    const [rows] = await pool.query(
      `SELECT d.*, s1.name as service_name, s2.name as depends_on_name
       FROM service_dependencies d
       JOIN services s1 ON d.service_id = s1.id
       JOIN services s2 ON d.depends_on_service_id = s2.id`
    );
    return rows;
  }
};

module.exports = dependencyModel;
