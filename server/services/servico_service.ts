import { db } from "../db.ts";

export async function buscarServicos() {
  const [rows] = await db.query("SELECT * FROM servicos WHERE ativo = 1 ORDER BY data_criacao DESC");
  return rows as any[];
}

export async function criarServico(data: any) {
  const [result] = await db.query(`
    INSERT INTO servicos (nome, categoria, valor_base, descricao, sub_servicos, ativo)
    VALUES (?, ?, ?, ?, ?, 1)
  `, [
    data.nome,
    data.categoria,
    data.valor_base,
    data.descricao,
    JSON.stringify(data.sub_servicos || [])
  ]);

  const novoId = (result as any).insertId;
  const [novoServico] = await db.query("SELECT * FROM servicos WHERE id = ?", [novoId]);

  return (novoServico as any[])[0];
}

export async function atualizarServico(id: number, data: any) {
  await db.query(`
    UPDATE servicos SET nome = ?, categoria = ?, valor_base = ?, descricao = ?, sub_servicos = ?
    WHERE id = ?
  `, [
    data.nome,
    data.categoria,
    data.valor_base,
    data.descricao,
    JSON.stringify(data.sub_servicos || []),
    id
  ]);
}

export async function deletarServico(id: number) {
  await db.query("UPDATE servicos SET ativo = 0 WHERE id = ?", [id]);
}
