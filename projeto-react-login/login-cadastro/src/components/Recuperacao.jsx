import { useState } from "react";

export default function Recuperacao({ mudarTela }) {
  const [email, setEmail] = useState("");

  const handleRecuperacao = (e) => {
    e.preventDefault();
    if (!email) {
      alert("Por favor, insira seu e-mail!");
      return;
    }
    alert(`Link de recuperação enviado para: ${email}`);
    mudarTela("login");
  };

  return (
    <div className="tela-container">
      <h1 className="titulo-principal">RECUPERAR SENHA</h1>
      <form onSubmit={handleRecuperacao}>
        <h2>Recuperação de Senha</h2>
        <input
          type="email"
          placeholder="Digite seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Enviar link</button>
        <p>
          <span onClick={() => mudarTela("login")}>Voltar para login</span>
        </p>
      </form>
    </div>
  );
}
