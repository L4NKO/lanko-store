const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const app = express();
console.log("VERSÃO DO EXPRESS:", require("express/package.json").version);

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
  enableKeepAlive: true,
  allowPublicKeyRetrieval: true,
});

app.get("/teste-rota", (req, res) => {
  res.send("A rota de teste está funcionando!");
});

app.get("/teste-banco", async (req, res) => {
  try {
    const [resultado] = await conexao.query("SELECT 1 AS teste");
    res.json({
      mensagem: "Conexão com MySQL realizada com sucesso!",
      resultado,
    });
  } catch (erro) {
    console.error(erro.message);
    res.status(500).json({
      mensagem: "Erro ao conectar ao banco de dados.",
    });
  }
});

// CADASTRAR USUÁRIO
app.post("/usuarios", async (req, res) => {
  try {
    const { nome, email, senha, telefone } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({
        mensagem: "Nome, e-mail e senha são obrigatórios.",
      });
    }

    const [existente] = await conexao.query(
      "SELECT id_usuario FROM usuario WHERE email = ?",
      [email],
    );

    if (existente.length > 0) {
      return res.status(409).json({
        mensagem: "Este e-mail já está cadastrado.",
      });
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const [resultado] = await conexao.query(
      `INSERT INTO usuario (nome, email, senha, telefone)
       VALUES (?, ?, ?, ?)`,
      [nome, email, senhaHash, telefone || null],
    );

    res.status(201).json({
      mensagem: "Usuário cadastrado com sucesso!",
      id_usuario: resultado.insertId,
    });
  } catch (erro) {
    console.error("Erro ao cadastrar usuário:", erro.message);
    res.status(500).json({
      mensagem: "Erro ao cadastrar usuário.",
    });
  }
});

// CONSULTAR USUÁRIOS
app.get("/usuarios", async (req, res) => {
  try {
    const [usuarios] = await conexao.query(
      `SELECT id_usuario, nome, email, telefone, tipo_usuario
       FROM usuario`,
    );

    res.json(usuarios);
  } catch (erro) {
    console.error("Erro ao consultar usuários:", erro.message);
    res.status(500).json({
      mensagem: "Erro ao consultar usuários.",
    });
  }
});

// CADASTRAR PRODUTO
app.post("/produtos", async (req, res) => {
  try {
    const { nome, id_categoria, preco, estoque } = req.body;

    if (
      !nome ||
      !id_categoria ||
      preco === undefined ||
      estoque === undefined
    ) {
      return res.status(400).json({
        mensagem: "Preencha todos os campos do produto.",
      });
    }

    if (!Number.isFinite(Number(preco)) || Number(preco) <= 0) {
      return res.status(400).json({
        mensagem: "Informe um preço válido.",
      });
    }

    if (!Number.isInteger(Number(estoque)) || Number(estoque) < 0) {
      return res.status(400).json({
        mensagem: "Informe um estoque inteiro e não negativo.",
      });
    }

    const [categorias] = await conexao.query(
      "SELECT id_categoria FROM categoria WHERE id_categoria = ?",
      [id_categoria],
    );

    if (categorias.length === 0) {
      return res.status(400).json({
        mensagem: "Categoria não encontrada.",
      });
    }

    const [resultado] = await conexao.query(
      `INSERT INTO produto (id_categoria, nome, preco, estoque)
       VALUES (?, ?, ?, ?)`,
      [id_categoria, nome.trim(), preco, estoque],
    );

    res.status(201).json({
      mensagem: "Produto cadastrado com sucesso!",
      id_produto: resultado.insertId,
    });
  } catch (erro) {
    console.error("Erro ao cadastrar produto:", erro.message);
    res.status(500).json({
      mensagem: "Erro ao cadastrar produto.",
    });
  }
});

// CONSULTAR PRODUTOS
app.get("/produtos", async (req, res) => {
  try {
    const [produtos] = await conexao.query(
      `SELECT
        p.id_produto,
        p.nome,
        c.nome AS categoria,
        p.preco,
        p.estoque
       FROM produto p
       INNER JOIN categoria c
       ON p.id_categoria = c.id_categoria`,
    );

    res.json(produtos);
  } catch (erro) {
    console.error("Erro ao consultar produtos:", erro.message);
    res.status(500).json({
      mensagem: "Erro ao consultar produtos.",
    });
  }
});

const PORT = 3002;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
