require('dotenv').config({ path: __dirname + '/.env' });

const express = require('express');
const cors = require('cors');
const conectarBanco = require('./config/database');
const jogosRoutes = require('./routes/jogosRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/jogos', jogosRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

const PORT = process.env.PORT || 3000;

conectarBanco()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
  })
  .catch((erro) => {
    console.error('Falha ao iniciar:', erro.message);
    process.exit(1);
  });
