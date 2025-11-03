import { useState } from "react";

/**
 * @fileoverview Componente de formulário de Cadastro.
 * @author Seu Nome (ou o nome da equipe)
 */

/**
 * Componente funcional para a tela de Cadastro de usuários.
 *
 * Ele gerencia o estado dos campos de nome, e-mail e senha, e
 * processa a submissão do formulário.
 *
 * @param {object} props As propriedades do componente.
 * @param {function(string): void} props.mudarTela Função callback para mudar a tela
 * principal da aplicação (ex: para 'login').
 * @returns {JSX.Element} Um elemento React que renderiza o formulário de cadastro.
 */
export default function Cadastro({ mudarTela }) {
  // ----------------------------------------------------------------------
  // 1. ESTADOS DO COMPONENTE
  // ----------------------------------------------------------------------

  // Estado para armazenar o valor do campo Nome.
  const [nome, setNome] = useState("");
  // Estado para armazenar o valor do campo E-mail.
  const [email, setEmail] = useState("");
  // Estado para armazenar o valor do campo Senha.
  const [senha, setSenha] = useState("");

  // ----------------------------------------------------------------------
  // 2. FUNÇÕES DE TRATAMENTO DE EVENTOS (HANDLERS)
  // ----------------------------------------------------------------------

  /**
   * Função que lida com a submissão do formulário de cadastro.
   *
   * 1. Previne o comportamento padrão do navegador (recarregar a página).
   * 2. Verifica se todos os campos obrigatórios foram preenchidos.
   * 3. Exibe uma mensagem de sucesso (simulada) e navega para a tela de login.
   *
   * @param {React.FormEvent} e O evento de submissão do formulário.
   */
  const handleCadastro = (e) => {
    // Previne o recarregamento padrão da página ao submeter o formulário
    e.preventDefault();

    // Validação básica: verifica se algum campo está vazio
    if (!nome || !email || !senha) {
      alert("Preencha todos os campos!");
      return; // Interrompe a função se a validação falhar
    }

    // SIMULAÇÃO DE CADASTRO
    // Em uma aplicação real, aqui o código faria uma chamada a uma API
    // para enviar os dados e criar o usuário no banco de dados.
    alert(`Usuário ${nome} cadastrado com sucesso!`);

    // Após o cadastro bem-sucedido, muda a tela para o login
    mudarTela("login");
  };

  // ----------------------------------------------------------------------
  // 3. RENDERIZAÇÃO
  // ----------------------------------------------------------------------

  return (
    <div className="tela-container">
      <h1 className="titulo-principal">CALCULADORA DE IMPOSTO DE RENDA</h1>

      {/* Formulário de Cadastro, vinculado ao handler de submissão */}
      <form onSubmit={handleCadastro} className="cadastro-form">
        <h2>Cadastrar</h2>

        {/* Campo Nome */}
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          // Atualiza o estado 'nome' a cada alteração no input
          onChange={(e) => setNome(e.target.value)}
        />

        {/* Campo E-mail */}
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          // Atualiza o estado 'email' a cada alteração no input
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Campo Senha */}
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          // Atualiza o estado 'senha' a cada alteração no input
          onChange={(e) => setSenha(e.target.value)}
        />

        {/* Botão de Submissão */}
        <button type="submit">Cadastrar</button>

        {/* Link para voltar à tela de Login */}
        <p>
          <span
            className="link-login" // Adicionei uma classe para melhor estilo/semântica
            onClick={() => mudarTela("login")}
            title="Clique para acessar a tela de login"
          >
            Voltar para o login
          </span>
        </p>
      </form>
    </div>
  );
}