const express = require("express");
const cors = require("cors");
const routes = require("./routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(routes);

// Porta do backend
app.listen(3001, () => {
  console.log("Backend rodando na porta 3001");
});
