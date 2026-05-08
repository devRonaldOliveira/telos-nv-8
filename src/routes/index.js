
const { Router } = require('express');
const movieRoutes = require('./movieRoutes'); 
const userRoutes = require('./user.routes');   
const authenticateRoutes = require('./authenticateRoutes');

const routes = Router();

routes.use('/movies', movieRoutes);
routes.use('/users', userRoutes);
routes.use('/authenticate', authenticateRoutes);

module.exports = routes;