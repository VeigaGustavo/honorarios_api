import { db } from "../db.ts";

export async function buscarEquipe() {
  const [rows] = await db.query("SELECT * FROM equipe WHERE ativo = 1 ORDER BY data_criacao DESC");
  return rows as any[];
}

export async function criarMembroEquipe(data: any) {
  const [result] = await db.query(`
    INSERT INTO equipe (nome, funcao, email, telefone, ativo)
    VALUES (?, ?, ?, ?, 1)
  `, [data.nome, data.funcao, data.email, data.telefone]);

  const novoId = (result as any).insertId;
  const [novoMembro] = await db.query("SELECT * FROM equipe WHERE id = ?", [novoId]);

  return (novoMembro as any[])[0];
}

export async function atualizarMembroEquipe(id: number, data: any) {
  await db.query(`
    UPDATE equipe SET nome = ?, funcao = ?, email = ?, telefone = ?
    WHERE id = ?
  `, [data.nome, data.funcao, data.email, data.telefone, id]);
}

export async function deletarMembroEquipe(id: number) {
  await db.query("UPDATE equipe SET ativo = 0 WHERE id = ?", [id]);
}
