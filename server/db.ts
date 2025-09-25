import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

export const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "@1945LibeRato@@",
  database: process.env.DB_NAME || "honorarios",
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,   // limite de conexões no pool
  queueLimit: 0          // sem limite de fila
});

// Função para testar conexão logo no start
export async function testDBConnection() {
  try {
    const [rows] = await db.query("SELECT NOW() AS currentTime");
    console.log("✅ MySQL conectado! Hora do servidor:", (rows as any)[0].currentTime);
  } catch (error) {
    console.error("❌ Erro ao conectar no MySQL:", error);
    process.exit(1); // encerra a aplicação se não conectar
  }
}
