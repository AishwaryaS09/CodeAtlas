const serviceModel = require('../models/serviceModel');
const dependencyModel = require('../models/dependencyModel');
const endpointModel = require('../models/endpointModel');
const versionModel = require('../models/versionModel');
const { success, error } = require('../utils/responseHandler');

const serviceController = {
  async create(req, res, next) {
    try {
      const { name, description, type, team, status, version, repository_url, documentation_url, environment, tech_stack, dependencies, api_endpoints } = req.body;

      const serviceId = await serviceModel.create({
        name,
        description,
        type,
        owner_id: req.user.id,
        team,
        status,
        version,
        repository_url,
        documentation_url,
        environment,
        tech_stack: tech_stack || []
      });

      if (dependencies && Array.isArray(dependencies)) {
        for (const depId of dependencies) {
          await dependencyModel.create(serviceId, depId);
        }
      }

      if (api_endpoints && Array.isArray(api_endpoints)) {
        for (const ep of api_endpoints) {
          await endpointModel.create({
            service_id: serviceId,
            method: ep.method,
            path: ep.path,
            description: ep.description || '',
            auth_required: ep.auth_required || false
          });
        }
      }

      await versionModel.create({
        service_id: serviceId,
        previous_version: null,
        new_version: version || '1.0.0',
        change_summary: 'Service created',
        updated_by: req.user.id
      });

      const service = await serviceModel.findById(serviceId);
      const deps = await dependencyModel.findByServiceId(serviceId);
      const endpoints = await endpointModel.findByServiceId(serviceId);
      const versions = await versionModel.findByServiceId(serviceId);

      return success(res, {
        ...service,
        dependencies: deps,
        api_endpoints: endpoints,
        version_history: versions
      }, 'Service created successfully', 201);
    } catch (err) {
      next(err);
    }
  },

  async getAll(req, res, next) {
    try {
      const { search, status, type, team } = req.query;
      const services = await serviceModel.findAll({ search, status, type, team });

      const result = await Promise.all(services.map(async (s) => {
        const deps = await dependencyModel.findByServiceId(s.id);
        return { ...s, dependencies: deps };
      }));

      return success(res, result);
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const service = await serviceModel.findById(req.params.id);
      if (!service) {
        return error(res, 'Service not found', 404);
      }

      const dependencies = await dependencyModel.findByServiceId(service.id);
      const dependents = await dependencyModel.findDependents(service.id);
      const endpoints = await endpointModel.findByServiceId(service.id);
      const versionHistory = await versionModel.findByServiceId(service.id);

      return success(res, {
        ...service,
        dependencies,
        dependents,
        api_endpoints: endpoints,
        version_history: versionHistory
      });
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const service = await serviceModel.findById(req.params.id);
      if (!service) {
        return error(res, 'Service not found', 404);
      }

      const { dependencies, api_endpoints, ...updateData } = req.body;

      if (updateData.version && updateData.version !== service.version) {
        await versionModel.create({
          service_id: service.id,
          previous_version: service.version,
          new_version: updateData.version,
          change_summary: updateData.change_summary || `Updated from ${service.version} to ${updateData.version}`,
          updated_by: req.user.id
        });
      }

      await serviceModel.update(req.params.id, updateData);

      if (dependencies && Array.isArray(dependencies)) {
        await dependencyModel.removeByServiceId(service.id);
        for (const depId of dependencies) {
          await dependencyModel.create(service.id, depId);
        }
      }

      if (api_endpoints && Array.isArray(api_endpoints)) {
        await endpointModel.removeByServiceId(service.id);
        for (const ep of api_endpoints) {
          await endpointModel.create({
            service_id: service.id,
            method: ep.method,
            path: ep.path,
            description: ep.description || '',
            auth_required: ep.auth_required || false
          });
        }
      }

      const updated = await serviceModel.findById(req.params.id);
      const deps = await dependencyModel.findByServiceId(service.id);
      const endpoints = await endpointModel.findByServiceId(service.id);
      const versions = await versionModel.findByServiceId(service.id);

      return success(res, {
        ...updated,
        dependencies: deps,
        api_endpoints: endpoints,
        version_history: versions
      }, 'Service updated successfully');
    } catch (err) {
      next(err);
    }
  },

  async delete(req, res, next) {
    try {
      const service = await serviceModel.findById(req.params.id);
      if (!service) {
        return error(res, 'Service not found', 404);
      }

      await serviceModel.delete(req.params.id);
      return success(res, null, 'Service deleted successfully');
    } catch (err) {
      next(err);
    }
  },

  async getStats(req, res, next) {
    try {
      const stats = await serviceModel.getStats();
      const totalEndpoints = await endpointModel.countAll();
      const recentUpdates = await versionModel.findRecent(5);

      return success(res, {
        ...stats,
        total_endpoints: totalEndpoints,
        recent_updates: recentUpdates
      });
    } catch (err) {
      next(err);
    }
  },

  async getTeams(req, res, next) {
    try {
      const teams = await serviceModel.getTeams();
      return success(res, teams);
    } catch (err) {
      next(err);
    }
  },

  async addDependency(req, res, next) {
    try {
      const { depends_on_service_id } = req.body;
      await dependencyModel.create(req.params.id, depends_on_service_id);
      return success(res, null, 'Dependency added successfully', 201);
    } catch (err) {
      next(err);
    }
  },

  async removeDependency(req, res, next) {
    try {
      await dependencyModel.remove(req.params.id, req.params.dependencyId);
      return success(res, null, 'Dependency removed successfully');
    } catch (err) {
      next(err);
    }
  },

  async addEndpoint(req, res, next) {
    try {
      const { method, path, description, auth_required } = req.body;
      const epId = await endpointModel.create({
        service_id: req.params.id,
        method,
        path,
        description,
        auth_required
      });
      return success(res, { id: epId }, 'Endpoint added successfully', 201);
    } catch (err) {
      next(err);
    }
  },

  async removeEndpoint(req, res, next) {
    try {
      await endpointModel.delete(req.params.endpointId);
      return success(res, null, 'Endpoint removed successfully');
    } catch (err) {
      next(err);
    }
  }
};

module.exports = serviceController;
