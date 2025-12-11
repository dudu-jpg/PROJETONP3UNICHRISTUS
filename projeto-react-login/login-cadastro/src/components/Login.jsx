import { useState } from "react";

export default function Login({ mudarTela }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // Aqui você colocaria a chamada ao backend
    if (!email || !senha) {
      alert("Preencha todos os campos!");
      return;
    }
    // Simulando login bem-sucedido
    alert("Login bem-sucedido!");
    mudarTela("formulario");
  };

  return (
    <div className="tela-container">
      <h1 className="titulo-principal">LOGIN</h1>
      <form onSubmit={handleLogin}>
        <h2>Login</h2>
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
        <button type="submit">Entrar</button>
        <p>
          <span onClick={() => mudarTela("cadastro")}>Cadastrar</span> |{" "}
          <span onClick={() => mudarTela("recuperacao")}>Recuperar Senha</span>
        </p>
      </form>
    </div>
  );
}
