const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.DATABASE_URL;

mongoose.connect(uri)
  .then(() => console.log(' Conectado ao banco de dados MongoDB'))
  .catch((err) => console.error(' Erro ao conectar ao MongoDB:', err));

module.exports = mongoose;