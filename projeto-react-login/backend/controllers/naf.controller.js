// controllers/nafController.js
exports.sendNAFEmail = async (req, res) => {
  const { email, results } = req.body;

  if (!email || !results) {
    return res.status(400).json({ success: false, message: "Dados incompletos." });
  }

  try {
    // Aqui você pode usar Nodemailer ou outro serviço real para enviar o email
    // Por enquanto vamos só simular
    console.log(`Enviando email para NAF: ${email}`);
    console.log("Resultados:", results);

    // Simula sucesso
    return res.json({ success: true, message: "Email enviado ao NAF" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Erro ao enviar email ao NAF" });
  }
};
