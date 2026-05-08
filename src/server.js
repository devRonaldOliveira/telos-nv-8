const express = require('express');

require('./config/dataBase'); // Conecta ao banco de dados

const { PORT } = require('./config/env');

const routes = require('./routes'); // Importa automaticamente o index.js da pasta

const app = express();

app.use(express.json()); // Essencial para ler o Body das requisições
app.use(routes);

app.listen(3000, () => {
  console.log("Servidor ativo em http://localhost:3000");
});