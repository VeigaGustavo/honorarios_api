import { db } from "../db.ts";

export async function buscarValores() {
  const [rows] = await db.query(`
    SELECT v.*, s.nome as servico_nome
    FROM valores v
    JOIN servicos s ON v.servico_id = s.id
    WHERE v.ativo = 1
    ORDER BY s.nome, v.faixa_min
  `);
  return rows as any[];
}

export async function criarValor(data: any) {
  const [result] = await db.query(`
    INSERT INTO valores (servico_id, faixa_min, faixa_max, multiplicador, valor_base, ativo)
    VALUES (?, ?, ?, ?, ?, 1)
  `, [
    data.servico_id,
    data.faixa_min,
    data.faixa_max,
    data.multiplicador,
    data.valor_base
  ]);

  const novoId = (result as any).insertId;
  const [novoValor] = await db.query("SELECT * FROM valores WHERE id = ?", [novoId]);

  return (novoValor as any[])[0];
}

export async function atualizarValor(id: number, data: any) {
  await db.query(`
    UPDATE valores 
    SET servico_id = ?, faixa_min = ?, faixa_max = ?, multiplicador = ?, valor_base = ?
    WHERE id = ?
  `, [
    data.servico_id,
    data.faixa_min,
    data.faixa_max,
    data.multiplicador,
    data.valor_base,
    id
  ]);
}

export async function deletarValor(id: number) {
  await db.query("UPDATE valores SET ativo = 0 WHERE id = ?", [id]);
}
