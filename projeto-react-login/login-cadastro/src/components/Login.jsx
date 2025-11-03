import { useState } from "react";

/**
 * @fileoverview Componente de formulário de Login.
 */

/**
 * Componente funcional para a tela de Login de usuários.
 *
 * Ele gerencia o estado dos campos de e-mail e senha, e
 * processa a submissão do formulário, verificando credenciais simuladas.
 *
 * @param {object} props As propriedades do componente.
 * @param {function(string): void} props.mudarTela Função callback para mudar a tela
 * principal da aplicação (ex: para 'cadastro', 'recuperacao' ou 'formulario').
 * @returns {JSX.Element} Um elemento React que renderiza o formulário de login.
 */
export default function Login({ mudarTela }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !senha) {
      alert("Preencha e-mail e senha!");
      return;
    }

    // Simulação de autenticação
    if (email === "teste@teste.com" && senha === "123456") {
      alert("Login realizado com sucesso!");
      mudarTela("formulario"); // 🚀 Vai para a tela do formulário
    } else {
      alert("E-mail ou senha inválidos!");
    }
  };

  return (
    <div className="tela-container">
      <h1 className="titulo-principal">CALCULADORA DE IMPOSTO DE RENDA</h1>

      <form onSubmit={handleLogin} className="login-form">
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
          <span
            className="link-recuperacao"
            onClick={() => mudarTela("recuperacao")}
          >
            Recuperar senha
          </span>{" "}
          |{" "}
          <span className="link-cadastro" onClick={() => mudarTela("cadastro")}>
            Cadastrar
          </span>
        </p>
      </form>
    </div>
  );
}
