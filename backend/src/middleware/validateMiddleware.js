const { validationResult } = require('express-validator');
const { error } = require('../utils/responseHandler');

const validateMiddleware = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const firstError = errors.array()[0];
    return error(res, firstError.msg, 400, errors.array());
  }
  next();
};

module.exports = validateMiddleware;
