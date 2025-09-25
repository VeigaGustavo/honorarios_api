import { db } from '../db.ts';

export async function buscarPropostas() {
  const [rows] = await db.query(`SELECT * FROM propostas WHERE ativo = 1 ORDER BY data_criacao DESC`);
  return rows as any[];
}

export async function criarProposta(data: any) {
  const numeroSequencial = await getProximoNumero();
  const numero = `PROP-${numeroSequencial.toString().padStart(4, '0')}`;

  const [result] = await db.query(`
    INSERT INTO propostas (
      numero, razao_social, cnpj, segmento, uf, contato,
      vendedor, quem_indicou, responsavel_estudo, analista_implantacao,
      desconto, vigencia, observacoes, status, valor_total,
      servicos_selecionados, historico_envios, data_criacao, ativo
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), 1)
  `, [
    numero, data.razao_social, data.cnpj, data.segmento, data.uf, data.contato,
    data.vendedor, data.quem_indicou, data.responsavel_estudo, data.analista_implantacao,
    data.desconto, data.vigencia, data.observacoes, data.status || 'rascunho',
    data.valor_total, JSON.stringify(data.servicos_selecionados),
    JSON.stringify(data.historico_envios || [])
  ]);

  const novaPropostaId = (result as any).insertId;
  const [novaProposta] = await db.query('SELECT * FROM propostas WHERE id = ?', [novaPropostaId]);

  return (novaProposta as any[])[0];
}

export async function atualizarProposta(id: number, data: any) {
  await db.query(`
    UPDATE propostas SET
      razao_social = ?, cnpj = ?, segmento = ?, uf = ?, contato = ?,
      vendedor = ?, quem_indicou = ?, responsavel_estudo = ?, analista_implantacao = ?,
      desconto = ?, vigencia = ?, observacoes = ?, status = ?, valor_total = ?,
      servicos_selecionados = ?, historico_envios = ?, data_ultima_alteracao = NOW()
    WHERE id = ?
  `, [
    data.razao_social, data.cnpj, data.segmento, data.uf, data.contato,
    data.vendedor, data.quem_indicou, data.responsavel_estudo, data.analista_implantacao,
    data.desconto, data.vigencia, data.observacoes, data.status, data.valor_total,
    JSON.stringify(data.servicos_selecionados), JSON.stringify(data.historico_envios), id
  ]);
}

export async function deletarProposta(id: number) {
  await db.query('UPDATE propostas SET ativo = 0 WHERE id = ?', [id]);
}

async function getProximoNumero(): Promise<number> {
  const [rows] = await db.query(`
    SELECT COALESCE(MAX(CAST(SUBSTRING(numero, 6) AS UNSIGNED)), 0) + 1 as proximo
    FROM propostas WHERE numero LIKE 'PROP-%'
  `);
  return (rows as any[])[0].proximo;
}
