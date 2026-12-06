import pg from 'pg';

/** Contrato mínimo usado pelos repositórios. Valores vão sempre em `parametros`. */
export interface Banco {
  query<T>(sql: string, parametros?: unknown[]): Promise<{ rows: T[] }>;
}

export function criarPool(url: string): pg.Pool {
  const pool = new pg.Pool({ connectionString: url });
  // Sem este tratamento, a queda de uma conexão ociosa encerraria o processo.
  pool.on('error', (erro) => console.error('Erro em conexão ociosa:', erro.message));
  return pool;
}
