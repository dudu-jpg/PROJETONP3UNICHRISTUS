import { useState } from "react";

export default function Cadastro({ mudarTela }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleCadastro = (e) => {
    e.preventDefault();
    if (!nome || !email || !senha) {
      alert("Preencha todos os campos!");
      return;
    }
    alert("Usuário cadastrado com sucesso!");
    mudarTela("login");
  };

  return (
    <div className="tela-container">
      <h1 className="titulo-principal">CADASTRO</h1>
      <form onSubmit={handleCadastro}>
        <h2>Cadastrar</h2>
        <input
          type="text"
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <button type="submit">Cadastrar</button>
        <p>
          <span onClick={() => mudarTela("login")}>Voltar para login</span>
        </p>
      </form>
    </div>
  );
}
