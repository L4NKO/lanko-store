const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
require("dotenv").config();
console.log("Usuário:", process.env.DB_USER);
console.log("Banco:", process.env.DB_NAME);
console.log("Senha carregada:", process.env.DB_PASSWORD ? "SIM" : "NÃO");
console.log("Tamanho da senha:", process.env.DB_PASSWORD?.length);

const app = express();

app.use(cors());
app.use(express.json());

const conexao = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ssl: undefined,
  flags: ["-FOUND_ROWS"],
  enableKeepAlive: true,
  allowPublicKeyRetrieval: true,
});

app.get("/", (req, res) => {
  res.send("Servidor da Lanko Store funcionando!");
});

app.get("/teste-banco", async (req, res) => {
  try {
    const [resultado] = await conexao.query("SELECT 1 AS teste");

    res.json({
      mensagem: "Conexão com MySQL realizada com sucesso!",
      resultado,
    });
  } catch (erro) {
    console.error("Erro ao conectar ao banco:", erro.message);

    res.status(500).json({
      mensagem: "Erro ao conectar ao banco de dados.",
    });
  }
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
