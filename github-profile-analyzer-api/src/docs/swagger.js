const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'CodeAtlas API',
      version: '1.0.0',
      description: 'Software Service Registry and Architecture Management Platform API',
      contact: {
        name: 'CodeAtlas Team'
      }
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ['./src/routes/*.js', './src/docs/*.yml']
};

const swaggerSpec = swaggerJsdoc(options);

/**
 * @swagger
 * tags:
 *   - name: Auth
 *     description: Authentication endpoints
 *   - name: Services
 *     description: Service management endpoints
 *   - name: Users
 *     description: User management endpoints (admin only)
 */

/**
 * @swagger
 * /api/v1/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Register a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [admin, developer, viewer]
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Validation error
 */

/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */

/**
 * @swagger
 * /api/v1/auth/me:
 *   get:
 *     tags: [Auth]
 *     summary: Get current user profile
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Current user data
 *       401:
 *         description: Not authenticated
 */

/**
 * @swagger
 * /api/v1/services:
 *   get:
 *     tags: [Services]
 *     summary: Get all services
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *       - in: query
 *         name: team
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of services
 *
 *   post:
 *     tags: [Services]
 *     summary: Create a new service
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - type
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               type:
 *                 type: string
 *               team:
 *                 type: string
 *               status:
 *                 type: string
 *               version:
 *                 type: string
 *               repository_url:
 *                 type: string
 *               documentation_url:
 *                 type: string
 *               environment:
 *                 type: string
 *               tech_stack:
 *                 type: array
 *                 items:
 *                   type: string
 *               dependencies:
 *                 type: array
 *                 items:
 *                   type: integer
 *               api_endpoints:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     method:
 *                       type: string
 *                     path:
 *                       type: string
 *                     description:
 *                       type: string
 *                     auth_required:
 *                       type: boolean
 *     responses:
 *       201:
 *         description: Service created
 */

/**
 * @swagger
 * /api/v1/services/{id}:
 *   get:
 *     tags: [Services]
 *     summary: Get service by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Service details
 *       404:
 *         description: Service not found
 *
 *   put:
 *     tags: [Services]
 *     summary: Update a service
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Service updated
 *
 *   delete:
 *     tags: [Services]
 *     summary: Delete a service (admin only)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Service deleted
 */

/**
 * @swagger
 * /api/v1/services/stats:
 *   get:
 *     tags: [Services]
 *     summary: Get service statistics
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Service statistics
 */

/**
 * @swagger
 * /api/v1/services/{id}/dependencies:
 *   post:
 *     tags: [Services]
 *     summary: Add a dependency to a service
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               depends_on_service_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Dependency added
 */

/**
 * @swagger
 * /api/v1/services/{id}/dependencies/{dependencyId}:
 *   delete:
 *     tags: [Services]
 *     summary: Remove a dependency
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: dependencyId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Dependency removed
 */

/**
 * @swagger
 * /api/v1/services/{id}/endpoints:
 *   post:
 *     tags: [Services]
 *     summary: Add an API endpoint to a service
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               method:
 *                 type: string
 *               path:
 *                 type: string
 *               description:
 *                 type: string
 *               auth_required:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Endpoint added
 */

/**
 * @swagger
 * /api/v1/services/{id}/endpoints/{endpointId}:
 *   delete:
 *     tags: [Services]
 *     summary: Remove an API endpoint
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: endpointId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Endpoint removed
 */

/**
 * @swagger
 * /api/v1/users:
 *   get:
 *     tags: [Users]
 *     summary: Get all users (admin only)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users
 *
 * /api/v1/users/{id}:
 *   get:
 *     tags: [Users]
 *     summary: Get user by ID (admin only)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: User data
 *
 *   delete:
 *     tags: [Users]
 *     summary: Delete a user (admin only)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: User deleted
 *
 * /api/v1/users/{id}/role:
 *   put:
 *     tags: [Users]
 *     summary: Update user role (admin only)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               role:
 *                 type: string
 *     responses:
 *       200:
 *         description: Role updated
 */

module.exports = swaggerSpec;
