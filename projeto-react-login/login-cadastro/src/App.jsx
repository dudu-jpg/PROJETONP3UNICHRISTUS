import { useState } from "react";
// Importa os componentes das diferentes telas da aplicação
import Login from "./components/Login";
import Cadastro from "./components/Cadastro";
import Recuperacao from "./components/Recuperacao";
import UserFormComponent from "./components/UserFormComponent"; // 📌 novo componente
import "./App.css";

function App() {
  const [tela, setTela] = useState("login");

  return (
    <div className="app-container">
      {tela === "login" && (
        <Login
          mudarTela={(novaTela) => {
            // Se o login for bem-sucedido, vá para o formulário
            if (novaTela === "formulario") setTela("formulario");
            else setTela(novaTela);
          }}
        />
      )}

      {tela === "cadastro" && <Cadastro mudarTela={setTela} />}
      {tela === "recuperacao" && <Recuperacao mudarTela={setTela} />}
      {tela === "formulario" && <UserFormComponent />}
    </div>
  );
}

export default App;
