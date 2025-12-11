const pool = require("../db");
const bcrypt = require("bcryptjs");
const nodemailer = require("nodemailer");
require("dotenv").config();

module.exports = {
  async register(req, res) {
    const { nome, email, senha } = req.body; // Campos do frontend

    if (!nome || !email || !senha)
      return res.status(400).json({ error: "Preencha todos os campos" });

    try {
      // Criptografa a senha
      const hashed = await bcrypt.hash(senha, 10);

      // Insere no banco
      const result = await pool.query(
        "INSERT INTO users (nome, email, senha) VALUES ($1, $2, $3) RETURNING id, nome, email",
        [nome, email, hashed]
      );

      // Configura transporte de email (Nodemailer)
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        secure: false,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
        tls: {
          rejectUnauthorized: false, // desenvolvimento
        },
      });

      // Envia notificação
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.NAF_EMAIL,
        subject: "Novo usuário cadastrado",
        text: `Novo usuário cadastrado:\nNome: ${nome}\nEmail: ${email}`,
      });

      return res.json(result.rows[0]);
    } catch (err) {
      console.log(err);
      return res.status(500).json({ error: "Erro ao cadastrar usuário" });
    }
  },

  async login(req, res) {
    const { email, senha } = req.body;

    if (!email || !senha)
      return res.status(400).json({ error: "Preencha todos os campos" });

    try {
      const result = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
      );

      if (result.rowCount === 0)
        return res.status(400).json({ error: "Usuário não encontrado" });

      const user = result.rows[0];

      const senhaCorreta = await bcrypt.compare(senha, user.senha);

      if (!senhaCorreta)
        return res.status(400).json({ error: "Senha incorreta" });

      delete user.senha; // remove senha antes de enviar
      return res.json({ user });
    } catch (err) {
      console.log(err);
      return res.status(500).json({ error: "Erro ao fazer login" });
    }
  },
};
