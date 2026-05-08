const { Router } = require('express');

const authenticateController = require('../controllers/authenticateControllers.js');

const routes = Router();

routes.post('/', authenticateController.login);

module.exports = routes;