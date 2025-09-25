import { db } from "../db.ts";

export async function buscarFuncionarios() {
  const [rows] = await db.query("SELECT * FROM funcionarios WHERE ativo = 1 ORDER BY data_criacao DESC");
  return rows as any[];
}

export async function criarFuncionario(data: any) {
  const [result] = await db.query(`
    INSERT INTO funcionarios (nome, cargo, email, telefone, salario, data_admissao, ativo)
    VALUES (?, ?, ?, ?, ?, ?, 1)
  `, [
    data.nome,
    data.cargo,
    data.email,
    data.telefone,
    data.salario,
    data.data_admissao
  ]);

  const novoId = (result as any).insertId;
  const [novoFuncionario] = await db.query("SELECT * FROM funcionarios WHERE id = ?", [novoId]);

  return (novoFuncionario as any[])[0];
}

export async function atualizarFuncionario(id: number, data: any) {
  await db.query(`
    UPDATE funcionarios SET nome = ?, cargo = ?, email = ?, telefone = ?, salario = ?, data_admissao = ?
    WHERE id = ?
  `, [
    data.nome,
    data.cargo,
    data.email,
    data.telefone,
    data.salario,
    data.data_admissao,
    id
  ]);
}

export async function deletarFuncionario(id: number) {
  await db.query("UPDATE funcionarios SET ativo = 0 WHERE id = ?", [id]);
}
