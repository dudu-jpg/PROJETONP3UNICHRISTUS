import { useState } from "react";

/**
 * @fileoverview Componente de formulário para Recuperação de Senha.
 * @author Seu Nome (ou o nome da equipe)
 */

/**
 * Componente funcional para a tela de Recuperação de Senha.
 *
 * Ele gerencia o estado do campo de e-mail e simula o processo de
 * envio de um link de recuperação para o e-mail fornecido.
 *
 * @param {object} props As propriedades do componente.
 * @param {function(string): void} props.mudarTela Função callback para mudar a tela
 * principal da aplicação (ex: para 'login').
 * @returns {JSX.Element} Um elemento React que renderiza o formulário de recuperação.
 */
export default function Recuperacao({ mudarTela }) {
  // ----------------------------------------------------------------------
  // 1. ESTADOS DO COMPONENTE
  // ----------------------------------------------------------------------

  // Estado para armazenar o valor do campo E-mail.
  const [email, setEmail] = useState("");

  // ----------------------------------------------------------------------
  // 2. FUNÇÕES DE TRATAMENTO DE EVENTOS (HANDLERS)
  // ----------------------------------------------------------------------

  /**
   * Função que lida com a submissão do formulário de recuperação de senha.
   *
   * 1. Previne o comportamento padrão do navegador.
   * 2. Verifica se o campo de e-mail foi preenchido.
   * 3. Simula o envio do link de recuperação e redireciona para a tela de login.
   *
   * @param {React.FormEvent} e O evento de submissão do formulário.
   */
  const handleRecuperacao = (e) => {
    // Previne o recarregamento padrão da página
    e.preventDefault();

    // Validação: verifica se o campo de e-mail está vazio
    if (!email) {
      alert("Por favor, insira seu e-mail!");
      return; // Interrompe a função se a validação falhar
    }

    // SIMULAÇÃO DE ENVIO DE LINK
    // Em uma aplicação real, aqui seria feita uma chamada a uma API
    // (ex: POST /api/password/forgot) para iniciar o processo de redefinição de senha.
    alert(`Link de recuperação enviado para: ${email}`);

    // Após a simulação, redireciona o usuário de volta para a tela de login
    mudarTela("login");
  };

  // ----------------------------------------------------------------------
  // 3. RENDERIZAÇÃO
  // ----------------------------------------------------------------------

  return (
    <div className="tela-container">
      <h1 className="titulo-principal">CALCULADORA DE IMPOSTO DE RENDA</h1>

      {/* Formulário de Recuperação, vinculado ao handler de submissão */}
      <form onSubmit={handleRecuperacao} className="recuperacao-form">
        <h2>Recuperar Senha</h2>

        {/* Campo E-mail */}
        <input
          type="email"
          placeholder="Digite seu e-mail"
          value={email}
          // Atualiza o estado 'email' a cada alteração no input
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Botão de Submissão */}
        <button type="submit">Enviar link</button>

        {/* Link para voltar à tela de Login */}
        <p>
          <span
            className="link-login"
            onClick={() => mudarTela("login")}
            title="Clique para voltar à tela de login"
          >
            Voltar para o login
          </span>
        </p>
      </form>
    </div>
  );
}
