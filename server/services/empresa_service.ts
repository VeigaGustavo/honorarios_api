import { db } from "../db.ts";

export async function buscarEmpresas() {
  const [rows] = await db.query("SELECT * FROM empresas WHERE ativo = 1 ORDER BY data_criacao DESC");
  return rows as any[];
}

export async function criarEmpresa(data: any) {
  const [result] = await db.query(`
    INSERT INTO empresas (razao_social, cnpj, segmento, uf, contato, ativo)
    VALUES (?, ?, ?, ?, ?, 1)
  `, [data.razao_social, data.cnpj, data.segmento, data.uf, data.contato]);

  const novaEmpresaId = (result as any).insertId;
  const [novaEmpresa] = await db.query("SELECT * FROM empresas WHERE id = ?", [novaEmpresaId]);

  return (novaEmpresa as any[])[0];
}

export async function atualizarEmpresa(id: number, data: any) {
  await db.query(`
    UPDATE empresas SET
      razao_social = ?, cnpj = ?, segmento = ?, uf = ?, contato = ?
    WHERE id = ?
  `, [data.razao_social, data.cnpj, data.segmento, data.uf, data.contato, id]);
}

export async function deletarEmpresa(id: number) {
  await db.query("UPDATE empresas SET ativo = 0 WHERE id = ?", [id]);
}
