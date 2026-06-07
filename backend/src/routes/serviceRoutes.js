const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const validateMiddleware = require('../middleware/validateMiddleware');
const { createServiceValidator, updateServiceValidator } = require('../validators/serviceValidator');

router.get('/stats', authMiddleware, serviceController.getStats);
router.get('/teams', authMiddleware, serviceController.getTeams);
router.get('/', authMiddleware, serviceController.getAll);
router.get('/:id', authMiddleware, serviceController.getById);

router.post('/',
  authMiddleware,
  roleMiddleware('admin', 'developer'),
  createServiceValidator,
  validateMiddleware,
  serviceController.create
);

router.put('/:id',
  authMiddleware,
  updateServiceValidator,
  validateMiddleware,
  serviceController.update
);

router.delete('/:id',
  authMiddleware,
  roleMiddleware('admin'),
  serviceController.delete
);

router.post('/:id/dependencies',
  authMiddleware,
  roleMiddleware('admin', 'developer'),
  serviceController.addDependency
);

router.delete('/:id/dependencies/:dependencyId',
  authMiddleware,
  roleMiddleware('admin', 'developer'),
  serviceController.removeDependency
);

router.post('/:id/endpoints',
  authMiddleware,
  roleMiddleware('admin', 'developer'),
  serviceController.addEndpoint
);

router.delete('/:id/endpoints/:endpointId',
  authMiddleware,
  roleMiddleware('admin', 'developer'),
  serviceController.removeEndpoint
);

module.exports = router;
