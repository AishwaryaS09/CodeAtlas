const { body } = require('express-validator');

const createServiceValidator = [
  body('name')
    .trim()
    .notEmpty().withMessage('Service name is required')
    .isLength({ min: 2, max: 255 }).withMessage('Name must be between 2 and 255 characters'),
  body('description')
    .optional()
    .trim(),
  body('type')
    .notEmpty().withMessage('Service type is required')
    .isIn(['frontend', 'backend', 'database', 'api', 'microservice', 'library', 'infrastructure'])
    .withMessage('Invalid service type'),
  body('team')
    .optional()
    .trim(),
  body('status')
    .optional()
    .isIn(['active', 'deprecated', 'in-development', 'maintenance'])
    .withMessage('Invalid status'),
  body('version')
    .optional()
    .trim(),
  body('repository_url')
    .optional()
    .trim(),
  body('documentation_url')
    .optional()
    .trim(),
  body('environment')
    .optional()
    .isIn(['production', 'staging', 'development'])
    .withMessage('Invalid environment'),
  body('tech_stack')
    .optional()
    .isArray().withMessage('Tech stack must be an array'),
  body('dependencies')
    .optional()
    .isArray().withMessage('Dependencies must be an array'),
  body('api_endpoints')
    .optional()
    .isArray().withMessage('API endpoints must be an array')
];

const updateServiceValidator = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 255 }).withMessage('Name must be between 2 and 255 characters'),
  body('type')
    .optional()
    .isIn(['frontend', 'backend', 'database', 'api', 'microservice', 'library', 'infrastructure'])
    .withMessage('Invalid service type'),
  body('status')
    .optional()
    .isIn(['active', 'deprecated', 'in-development', 'maintenance'])
    .withMessage('Invalid status'),
  body('environment')
    .optional()
    .isIn(['production', 'staging', 'development'])
    .withMessage('Invalid environment'),
  body('tech_stack')
    .optional()
    .isArray().withMessage('Tech stack must be an array')
];

module.exports = { createServiceValidator, updateServiceValidator };
