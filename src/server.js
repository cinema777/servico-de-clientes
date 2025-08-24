require('dotenv').config();
const express = require('express');
const clientRoutes = require('./routers/clientRoutes');
const db = require('./config/database')

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/*async function testDbConnection() {
  try {
    const result = await db.query('SELECT NOW()');
    console.log('Data e hora do banco de dados:', result.rows[0].now);
  } catch (err) {
    console.error('Erro ao conectar com o banco de dados:', err);
  }
}

testDbConnection(); // Chama a função de teste
*/

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: "running" });
});

app.use('/api', clientRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});