const express = require('express');

require('./config/dataBase'); 

const { PORT } = require('./config/env');

const routes = require('./routes'); 

const app = express();

app.use(express.json()); 
app.use(routes);

app.listen(3000, () => {
  console.log("Servidor ativo em http://localhost:3000");
});