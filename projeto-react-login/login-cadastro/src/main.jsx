import React from "react";
import ReactDOM from "react-dom/client"; // Importa o cliente DOM do React
import App from "./App"; // Importa o componente raiz da aplicação
import "./index.css"; // Importa os estilos globais (se houver)

/**
 * @fileoverview Ponto de entrada da aplicação.
 * Este arquivo é responsável por inicializar a aplicação React e
 * renderizar o componente principal no DOM.
 * @author Seu Nome (ou o nome da equipe)
 */

// ----------------------------------------------------------------------
// INICIALIZAÇÃO DA APLICAÇÃO
// ----------------------------------------------------------------------

// 1. Cria a raiz de renderização do React
// O método createRoot() configura a área onde a aplicação será injetada.
// O alvo é o elemento HTML com o ID "root" (que geralmente está no index.html).
ReactDOM.createRoot(document.getElementById("root")).render(
  // 2. Renderiza o componente raiz
  <React.StrictMode>
    {/*
      O <React.StrictMode> é um componente que ajuda a identificar
      problemas e práticas não recomendadas durante o desenvolvimento.
    */}
    <App />
  </React.StrictMode>
);

// NOTA: Em React moderno (a partir da versão 18), este é o padrão para
// iniciar o renderizador concorrente.