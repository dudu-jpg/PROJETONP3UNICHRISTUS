const express = require("express");
const routes = express.Router();
const auth = require("./controllers/authController");
const nodemailer = require("nodemailer");

// -------------------------------------------------
// ROTAS DE AUTENTICAÇÃO
// -------------------------------------------------
routes.post("/auth/register", auth.register);
routes.post("/auth/login", auth.login);

// -------------------------------------------------
// CONFIGURAÇÃO DO NODMAILER PARA ENVIAR EMAIL AO NAF
// -------------------------------------------------
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com", // substitua pelo seu SMTP real
  port: 587,
  secure: false, // true se for 465
  auth: {
    user: "eduardovascondrade@gmail.com", // seu e-mail
    pass: "xffyravlbigxknfd", // sua senha de SMTP
  },
  tls: {
    rejectUnauthorized: false, // permite certificados autoassinados
  },
});

// -------------------------------------------------
// ROTA PARA ENVIAR EMAIL AO NAF
// -------------------------------------------------
routes.post("/send-naf-email", async (req, res) => {
  const { email, results } = req.body;

  if (!email || !results) {
    return res.status(400).json({ success: false, message: "Faltam dados" });
  }

  const { basePF, irpf, pj } = results;

  const mailOptions = {
    from: '"Calculadora IR" <seu-email@dominio.com>',
    to: email,
    subject: "Resultados da Calculadora IRPF/PJ",
    html: `
      <h2>Resultados da Tributação</h2>
      <p><strong>Pessoa Física (PF)</strong></p>
      <p>Base de cálculo: R$ ${basePF.toFixed(2)}</p>
      <p>IR a pagar: R$ ${irpf.toFixed(2)}</p>

      <p><strong>Pessoa Jurídica (PJ)</strong></p>
      <p>Pró-labore: R$ ${pj.proLabore.toFixed(2)}</p>
      <p>Simples Nacional (6%): R$ ${pj.simples.toFixed(2)}</p>
      <p>INSS (11% sobre pró-labore): R$ ${pj.inss.toFixed(2)}</p>
      <p>Total PJ a pagar: R$ ${pj.total.toFixed(2)}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Erro ao enviar e-mail" });
  }
});

module.exports = routes;
