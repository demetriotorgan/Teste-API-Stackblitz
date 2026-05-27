const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());

app.use(express.static('public'));
app.use((req, res, next) => {
  console.log('Requisição recebida');

  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', '*');

  next();
});

app.get('/', (req, res) => {
  res.send('Servidor Rodando :)');
});

app.get('/api/mensagem', (req, res) => {
  res.json({
    mensagem: 'API funcionando!',
  });
});

app.listen(3000, () => {
  console.log('Servidor rodando');
});
