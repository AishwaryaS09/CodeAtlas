-- CodeAtlas Database Schema
-- Software Service Registry and Architecture Management Platform

CREATE DATABASE IF NOT EXISTS codeatlas_db;
USE codeatlas_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'developer', 'viewer') DEFAULT 'viewer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Services table
CREATE TABLE IF NOT EXISTS services (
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
);

-- Service Dependencies table
CREATE TABLE IF NOT EXISTS service_dependencies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  service_id INT NOT NULL,
  depends_on_service_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE,
  FOREIGN KEY (depends_on_service_id) REFERENCES services(id) ON DELETE CASCADE,
  UNIQUE KEY unique_dependency (service_id, depends_on_service_id)
);

-- API Endpoints table
CREATE TABLE IF NOT EXISTS api_endpoints (
  id INT AUTO_INCREMENT PRIMARY KEY,
  service_id INT NOT NULL,
  method ENUM('GET', 'POST', 'PUT', 'DELETE', 'PATCH') NOT NULL,
  path VARCHAR(500) NOT NULL,
  description TEXT,
  auth_required BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);

-- Version History table
CREATE TABLE IF NOT EXISTS version_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  service_id INT NOT NULL,
  previous_version VARCHAR(50),
  new_version VARCHAR(50) NOT NULL,
  change_summary TEXT,
  updated_by INT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE,
  FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
);
