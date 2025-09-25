import express from "express";
import cors from "cors";
import { testDBConnection } from "./db.ts";

// Importa os routers de cada módulo
import { propostasRouter } from "./routes/proposta_route.ts";
import { empresasRouter } from "./routes/empresa_route.ts";
import { equipeRouter } from "./routes/equipe_route.ts";
import { funcionariosRouter } from "./routes/funcionario_route.ts";
import { servicosRouter } from "./routes/servico_route.ts";
import { valoresRouter } from "./routes/valor_route.ts";

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", async (req, res) => {
  try {
    await testDBConnection();
    res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      database: "connected",
    });
  } catch {
    res.status(500).json({ status: "error", database: "not connected" });
  }
});

// Rotas principais
app.use("/api/propostas", propostasRouter);
app.use("/api/empresas", empresasRouter);
app.use("/api/equipe", equipeRouter);
app.use("/api/funcionarios", funcionariosRouter);
app.use("/api/servicos", servicosRouter);
app.use("/api/valores", valoresRouter);

// Iniciar servidor
app.listen(PORT, async () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📊 API disponível em http://localhost:${PORT}/api`);
  await testDBConnection();
});
