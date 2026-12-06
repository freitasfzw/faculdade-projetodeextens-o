import { readdir, readFile } from 'node:fs/promises';
import type { Banco } from './banco.js';

const PASTA = new URL('../../migracoes/', import.meta.url);

/**
 * Aplica, em ordem, as migrações ainda não registradas.
 * `banco` deve ser uma única conexão (não um pool), por causa das transações.
 * `executarScript` roda um arquivo SQL com vários comandos.
 */
export async function aplicarMigracoes(
  banco: Banco,
  executarScript: (sql: string) => Promise<unknown>,
): Promise<string[]> {
  await banco.query(
    `CREATE TABLE IF NOT EXISTS migracoes (
       nome VARCHAR(255) PRIMARY KEY,
       aplicada_em TIMESTAMPTZ NOT NULL DEFAULT now()
     )`,
  );
  const { rows } = await banco.query<{ nome: string }>('SELECT nome FROM migracoes');
  const aplicadas = new Set(rows.map((r) => r.nome));
  const arquivos = (await readdir(PASTA)).filter((a) => a.endsWith('.sql')).sort();
  const novas = arquivos.filter((a) => !aplicadas.has(a));

  for (const nome of novas) {
    const sql = await readFile(new URL(nome, PASTA), 'utf8');
    await banco.query('BEGIN');
    try {
      await executarScript(sql);
      await banco.query('INSERT INTO migracoes (nome) VALUES ($1)', [nome]);
      await banco.query('COMMIT');
    } catch (erro) {
      await banco.query('ROLLBACK');
      throw erro;
    }
  }
  return novas;
}
