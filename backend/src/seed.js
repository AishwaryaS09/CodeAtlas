require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('../config/db');
const userModel = require('./models/userModel');
const serviceModel = require('./models/serviceModel');
const dependencyModel = require('./models/dependencyModel');
const endpointModel = require('./models/endpointModel');
const versionModel = require('./models/versionModel');

async function seed() {
  try {
    console.log('Creating database tables...');

    await pool.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'codeatlas_db'}`);
    await pool.query(`USE ${process.env.DB_NAME || 'codeatlas_db'}`);

    await userModel.createTable();
    await serviceModel.createTable();
    await dependencyModel.createTable();
    await endpointModel.createTable();
    await versionModel.createTable();

    console.log('Tables created successfully.');

    const existingAdmin = await userModel.findByEmail('admin@codeatlas.io');
    if (existingAdmin) {
      console.log('Seed data already exists. Skipping...');
      process.exit(0);
    }

    const salt = await bcrypt.genSalt(10);

    const adminId = await userModel.create({
      name: 'Admin User',
      email: 'admin@codeatlas.io',
      password: await bcrypt.hash('admin123', salt),
      role: 'admin'
    });

    const devId = await userModel.create({
      name: 'Developer User',
      email: 'dev@codeatlas.io',
      password: await bcrypt.hash('dev123', salt),
      role: 'developer'
    });

    const viewerId = await userModel.create({
      name: 'Viewer User',
      email: 'viewer@codeatlas.io',
      password: await bcrypt.hash('viewer123', salt),
      role: 'viewer'
    });

    console.log('Users created.');

    const postgresId = await serviceModel.create({
      name: 'PostgreSQL Database',
      description: 'Primary relational database for platform data storage. Handles all transactional data, user records, and service metadata.',
      type: 'database',
      owner_id: adminId,
      team: 'Platform Engineering',
      status: 'active',
      version: '14.5',
      repository_url: '',
      documentation_url: 'https://postgresql.org/docs',
      environment: 'production',
      tech_stack: ['PostgreSQL', 'PL/pgSQL', 'PgBouncer']
    });

    const apiGatewayId = await serviceModel.create({
      name: 'API Gateway',
      description: 'Central entry point for all API traffic. Handles routing, rate limiting, authentication, and request forwarding to internal services.',
      type: 'api',
      owner_id: adminId,
      team: 'Platform Engineering',
      status: 'active',
      version: '3.2.1',
      repository_url: 'https://github.com/codeatlas/api-gateway',
      documentation_url: 'https://docs.codeatlas.io/api-gateway',
      environment: 'production',
      tech_stack: ['Node.js', 'Express', 'Redis', 'NGINX']
    });

    const authServiceId = await serviceModel.create({
      name: 'Auth Service',
      description: 'Authentication and authorization service. Manages user login, JWT token generation, OAuth2 flows, and role-based access control.',
      type: 'microservice',
      owner_id: devId,
      team: 'Security Team',
      status: 'active',
      version: '2.1.0',
      repository_url: 'https://github.com/codeatlas/auth-service',
      documentation_url: 'https://docs.codeatlas.io/auth',
      environment: 'production',
      tech_stack: ['Node.js', 'Express', 'JWT', 'Redis', 'PostgreSQL']
    });

    const userServiceId = await serviceModel.create({
      name: 'User Management Service',
      description: 'User profile and account management service. Handles CRUD operations for user profiles, preferences, and account settings.',
      type: 'microservice',
      owner_id: devId,
      team: 'Security Team',
      status: 'active',
      version: '1.5.0',
      repository_url: 'https://github.com/codeatlas/user-service',
      documentation_url: 'https://docs.codeatlas.io/users',
      environment: 'production',
      tech_stack: ['Node.js', 'Express', 'MongoDB', 'Redis']
    });

    const paymentId = await serviceModel.create({
      name: 'Payment Gateway Service',
      description: 'Handles payment processing, invoicing, and subscription management. Integrates with Stripe and PayPal.',
      type: 'microservice',
      owner_id: devId,
      team: 'Payments Team',
      status: 'active',
      version: '3.0.0',
      repository_url: 'https://github.com/codeatlas/payment-service',
      documentation_url: 'https://docs.codeatlas.io/payments',
      environment: 'production',
      tech_stack: ['Node.js', 'Express', 'Stripe', 'PayPal', 'PostgreSQL']
    });

    const notificationId = await serviceModel.create({
      name: 'Notification Service',
      description: 'Multi-channel notification delivery service. Sends emails, SMS, push notifications, and in-app alerts.',
      type: 'microservice',
      owner_id: devId,
      team: 'Platform Engineering',
      status: 'active',
      version: '1.8.0',
      repository_url: 'https://github.com/codeatlas/notification-service',
      documentation_url: 'https://docs.codeatlas.io/notifications',
      environment: 'production',
      tech_stack: ['Node.js', 'Express', 'RabbitMQ', 'SendGrid', 'Firebase']
    });

    const frontendId = await serviceModel.create({
      name: 'Frontend Web App',
      description: 'Main web application for the CodeAtlas platform. React-based SPA providing the user interface for service management.',
      type: 'frontend',
      owner_id: devId,
      team: 'Frontend Team',
      status: 'active',
      version: '4.0.0',
      repository_url: 'https://github.com/codeatlas/frontend',
      documentation_url: 'https://docs.codeatlas.io/frontend',
      environment: 'production',
      tech_stack: ['React', 'TypeScript', 'Redux', 'Tailwind CSS', 'Vite']
    });

    const analyticsId = await serviceModel.create({
      name: 'Analytics Service',
      description: 'Data analytics and reporting service. Processes usage metrics, generates reports, and provides business intelligence insights.',
      type: 'microservice',
      owner_id: devId,
      team: 'Data Team',
      status: 'in-development',
      version: '0.9.0',
      repository_url: 'https://github.com/codeatlas/analytics-service',
      documentation_url: '',
      environment: 'staging',
      tech_stack: ['Python', 'FastAPI', 'Apache Spark', 'ClickHouse', 'Redis']
    });

    const legacyApiId = await serviceModel.create({
      name: 'Legacy REST API',
      description: 'Deprecated REST API v1. Still serving some legacy clients. Scheduled for sunset.',
      type: 'api',
      owner_id: adminId,
      team: 'Platform Engineering',
      status: 'deprecated',
      version: '1.0.0',
      repository_url: '',
      documentation_url: '',
      environment: 'production',
      tech_stack: ['PHP', 'Apache', 'MySQL']
    });

    const cacheServiceId = await serviceModel.create({
      name: 'Redis Cache Cluster',
      description: 'Distributed caching layer for improving application performance. Used for session storage, API response caching, and rate limiting.',
      type: 'infrastructure',
      owner_id: adminId,
      team: 'Platform Engineering',
      status: 'active',
      version: '7.0',
      repository_url: '',
      documentation_url: 'https://redis.io/docs',
      environment: 'production',
      tech_stack: ['Redis', 'Redis Cluster', 'Redis Sentinel']
    });

    console.log('Services created.');

    await dependencyModel.create(frontendId, authServiceId);
    await dependencyModel.create(frontendId, userServiceId);
    await dependencyModel.create(frontendId, notificationId);
    await dependencyModel.create(frontendId, apiGatewayId);

    await dependencyModel.create(frontendId, analyticsId);
    await dependencyModel.create(apiGatewayId, authServiceId);
    await dependencyModel.create(apiGatewayId, userServiceId);
    await dependencyModel.create(apiGatewayId, paymentId);
    await dependencyModel.create(apiGatewayId, notificationId);

    await dependencyModel.create(authServiceId, postgresId);
    await dependencyModel.create(authServiceId, cacheServiceId);
    await dependencyModel.create(userServiceId, postgresId);
    await dependencyModel.create(paymentId, postgresId);
    await dependencyModel.create(notificationId, postgresId);
    await dependencyModel.create(analyticsId, postgresId);

    await dependencyModel.create(authServiceId, cacheServiceId);
    await dependencyModel.create(apiGatewayId, cacheServiceId);

    await dependencyModel.create(analyticsId, notificationId);

    console.log('Dependencies created.');

    await endpointModel.create({ service_id: authServiceId, method: 'POST', path: '/api/v1/auth/register', description: 'Register new user', auth_required: false });
    await endpointModel.create({ service_id: authServiceId, method: 'POST', path: '/api/v1/auth/login', description: 'User login', auth_required: false });
    await endpointModel.create({ service_id: authServiceId, method: 'GET', path: '/api/v1/auth/me', description: 'Get current user', auth_required: true });
    await endpointModel.create({ service_id: authServiceId, method: 'POST', path: '/api/v1/auth/refresh', description: 'Refresh token', auth_required: true });

    await endpointModel.create({ service_id: userServiceId, method: 'GET', path: '/api/v1/users', description: 'List all users', auth_required: true });
    await endpointModel.create({ service_id: userServiceId, method: 'GET', path: '/api/v1/users/:id', description: 'Get user by ID', auth_required: true });
    await endpointModel.create({ service_id: userServiceId, method: 'PUT', path: '/api/v1/users/:id', description: 'Update user profile', auth_required: true });
    await endpointModel.create({ service_id: userServiceId, method: 'DELETE', path: '/api/v1/users/:id', description: 'Delete user', auth_required: true });

    await endpointModel.create({ service_id: paymentId, method: 'POST', path: '/api/v1/payments/charge', description: 'Process payment', auth_required: true });
    await endpointModel.create({ service_id: paymentId, method: 'GET', path: '/api/v1/payments/history', description: 'Get payment history', auth_required: true });
    await endpointModel.create({ service_id: paymentId, method: 'POST', path: '/api/v1/payments/refund', description: 'Process refund', auth_required: true });

    await endpointModel.create({ service_id: notificationId, method: 'POST', path: '/api/v1/notifications/send', description: 'Send notification', auth_required: true });
    await endpointModel.create({ service_id: notificationId, method: 'GET', path: '/api/v1/notifications', description: 'Get user notifications', auth_required: true });
    await endpointModel.create({ service_id: notificationId, method: 'PUT', path: '/api/v1/notifications/:id/read', description: 'Mark as read', auth_required: true });

    await endpointModel.create({ service_id: apiGatewayId, method: 'GET', path: '/api/v1/health', description: 'Health check', auth_required: false });
    await endpointModel.create({ service_id: apiGatewayId, method: 'GET', path: '/api/v1/metrics', description: 'Platform metrics', auth_required: true });

    console.log('API endpoints created.');

    await versionModel.create({ service_id: authServiceId, previous_version: '2.0.0', new_version: '2.1.0', change_summary: 'Added OAuth2 support and improved token refresh flow', updated_by: devId });
    await versionModel.create({ service_id: authServiceId, previous_version: '1.0.0', new_version: '2.0.0', change_summary: 'Major refactor: migrated to JWT-based auth, added RBAC', updated_by: adminId });

    await versionModel.create({ service_id: paymentId, previous_version: '2.5.0', new_version: '3.0.0', change_summary: 'Complete rewrite: added Stripe integration, improved error handling', updated_by: devId });

    await versionModel.create({ service_id: frontendId, previous_version: '3.0.0', new_version: '4.0.0', change_summary: 'Migrated from Webpack to Vite, added TypeScript support', updated_by: devId });

    await versionModel.create({ service_id: analyticsId, previous_version: '0.8.0', new_version: '0.9.0', change_summary: 'Added real-time dashboards and CSV export feature', updated_by: devId });

    console.log('Version history created.');

    console.log('\n========================================');
    console.log('  CodeAtlas Database Seeded Successfully!');
    console.log('========================================\n');
    console.log('Demo Credentials:');
    console.log('  Admin:     admin@codeatlas.io / admin123');
    console.log('  Developer: dev@codeatlas.io / dev123');
    console.log('  Viewer:    viewer@codeatlas.io / viewer123');
    console.log('\nServices created:');
    console.log('  1. PostgreSQL Database');
    console.log('  2. API Gateway');
    console.log('  3. Auth Service');
    console.log('  4. User Management Service');
    console.log('  5. Payment Gateway Service');
    console.log('  6. Notification Service');
    console.log('  7. Frontend Web App');
    console.log('  8. Analytics Service');
    console.log('  9. Legacy REST API');
    console.log('  10. Redis Cache Cluster\n');

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
