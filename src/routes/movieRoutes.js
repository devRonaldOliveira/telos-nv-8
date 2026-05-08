const { Router } = require('express');

const movieController = require('../controllers/movieControllers.js');

const { verifyAuthentication } = require('../middles/verifyAuthentication.js');

const routes = Router();

routes.get('/', movieController.index);
routes.post('/',verifyAuthentication, movieController.store);
routes.put('/:id', movieController.update); 
routes.delete('/:id', movieController.delete); 

module.exports = routes;