const express = require("express");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
app.use(bodyParser.json());
app.use(express.static("frontend"));

const dbPath = path.join(__dirname, "../banco.sqlite");
const db = new sqlite3.Database(dbPath);

// Cria a tabela se não existir
db.run(`CREATE TABLE IF NOT EXISTS colaboradores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT,
  cargo TEXT
)`);

// Rota para cadastrar colaborador
app.post("/colaboradores", (req, res) => {
  const { nome, cargo } = req.body;
  db.run("INSERT INTO colaboradores (nome, cargo) VALUES (?, ?)", [nome, cargo], function (err) {
    if (err) return res.status(500).send(err.message);
    res.send("Colaborador cadastrado com sucesso!");
  });
});

// Rota para listar colaboradores
app.get("/colaboradores", (req, res) => {
  db.all("SELECT * FROM colaboradores", (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});