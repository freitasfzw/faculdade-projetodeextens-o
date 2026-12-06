import { PGlite } from '@electric-sql/pglite';
import type { Banco } from '../../src/persistencia/banco.js';
import { aplicarMigracoes } from '../../src/persistencia/migracoes.js';

/** PostgreSQL em memória, com o mesmo esquema da aplicação. */
export async function criarBancoDeTeste() {
  const pglite = new PGlite();
  const banco: Banco = { query: (sql, parametros) => pglite.query(sql, parametros) };
  const migrar = () => aplicarMigracoes(banco, (sql) => pglite.exec(sql));
  await migrar();
  return { banco, migrar, fechar: () => pglite.close() };
}
